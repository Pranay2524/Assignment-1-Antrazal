import pool from "../Connection/db.js";

export const createPolicy = async (req,res) =>{
    try {
      const {patient_id, policy_number, plan_name, sum_insured, start_date, end_date, status} = req.body; 
    if (
      !patient_id ||
      !policy_number ||
      !plan_name ||
      !sum_insured ||
      !start_date ||
      !end_date
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required except status",
      });
    }
      const sql = 'INSERT INTO policy(patient_id, policy_number, plan_name, sum_insured, start_date, end_date, status) values (?,?,?,?,?,?,?)';
      const [result] = await pool.query(sql, [
      patient_id,
      policy_number,
      plan_name,
      sum_insured,
      start_date,
      end_date,
      status || 'active',
    ]);
      return res.status(200).json({
        success:true,
        message:"",
        policyId: result.insertId
      })
    } catch (error) {
        console.log(error);
    }
}
export const getAllPolicies = async (req,res) =>{
    try {
        const [policies] = await pool.query('Select * from policy');
        return res.status(200).json({success:true, message:"data retrieve successfully", data:policies});
    } catch (error) {
        console.log(error);
    }
}
export const getPoliciesByPatient = async (req,res) =>{
    try {
        const id = req.params.id;
        const [policies] = await pool.query('select * from policy where patient_id = ?',[id]);
        return res.status(200).json({success:true, message:"data retrieve successfully", data:policies});
    } catch (error) {
        console.log(error);
    }
}
export const activePolicies = async (req,res) =>{
    try {
        const sql = `select count(id) as activeCount from policy where status = 'active'`
        const [result] = await pool.query(sql);
        return res.status(200).json({success:true, message:"get actived policies", activeCount:result[0].activeCount});
    } catch (error) {
        console.log(error);
    }
}
export const canceledPolicies = async (req,res) =>{
    try {
        const sql = `select count(*) as cancelledCount from policy where status = 'cancelled'`
        const [result] = await pool.query(sql);
        return res.status(200).json({success:true, message:"get cancelled policies", result:result[0].cancelledCount});
    } catch (error) {
        console.log(error);
        return res.json({
            success:false,
            error:error,
        })
    }
}
export const expiredPolicies = async (req,res) =>{
    try {
        const sql = `select count(*) as expiredCount from policy where status = 'expired'`
        const [result] = await pool.query(sql);
        return res.status(200).json({success:true, message:"get expired policies", result:result[0].expiredCount});
    } catch (error) {
        console.log(error);
        return res.json({
            success:false,
            error:error,
        })
    }
}
export const expiryingIn30Days = async (req,res) =>{
    try {
        const sql = `select count(*) as policiesExpirying from policy WHERE end_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 30 DAY)`
        const [result] = await pool.query(sql);
        return res.status(200).json({success:true, message:"get expired policies", result:result[0].policiesExpirying});
    } catch (error) {
        console.log(error);
        return res.json({
            success:false,
            error:error,
        })
    }
}
export const statusOfPolicies = async(req,res) =>{
    try {
        const sql = `SELECT
       SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS activeCount,
       SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelledCount,
       SUM(CASE WHEN status = 'expired' THEN 1 ELSE 0 END) AS expiredCount,
       SUM(CASE WHEN end_date between CURDATE() AND DATE_ADD(CURDATE(),INTERVAL 30 DAY) THEN 1 ELSE 0 END) AS expiringCount
       FROM policy;`
        const [result] = await pool.query(sql);
        return res.status(200).json({success:true, message:"get status of policies", result:result[0]});
    } catch (error) {
        return res.json({
            success:false,
            error:error,
        })
    }
}
export const cancelPolicy = async (req,res) =>{
    try {
        const id = req.params.id;
        const sql = `update policy set status = "cancelled", end_date = CURDATE() where id = ?`;
        const [result] = await pool.query(sql,[id]);
        return res.json({
            success: true,
            message:"policy get cancelled",
            updatedPolicy: result.affectedRows,
        })
    } catch (error) {
       console.log(error); 
       return res.json({
            success:false,
            error:error,
        }) 
    }
}
export const renewPolicy = async (req, res) => {
    try {
        const id = req.params.id;
        const sql = `
            UPDATE policy 
            SET status = "active", 
                end_date = DATE_ADD(end_date, INTERVAL 1 YEAR)
            WHERE id = ?
        `;
        const [result] = await pool.query(sql, [id]);
        return res.status(200).json({
            success: true,
            message: "Policy renewed successfully",
            updatedPolicy: result.affectedRows,
        });
    } catch (error) {
        console.log(error);
        return res.json({
            success:false,
            error:error,
        })
    }
};
