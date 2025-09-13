-- 为anon和authenticated角色设置表权限

-- 为users表设置权限
GRANT SELECT, INSERT, UPDATE ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;

-- 为submissions表设置权限
GRANT SELECT, INSERT, UPDATE ON submissions TO anon;
GRANT ALL PRIVILEGES ON submissions TO authenticated;

-- 为user_progress表设置权限
GRANT SELECT, INSERT, UPDATE ON user_progress TO anon;
GRANT ALL PRIVILEGES ON user_progress TO authenticated;

-- 为leaderboard视图设置权限
GRANT SELECT ON leaderboard TO anon;
GRANT SELECT ON leaderboard TO authenticated;

-- 检查当前权限设置
SELECT grantee, table_name, privilege_type 
FROM information_schema.role_table_grants 
WHERE table_schema = 'public' 
AND grantee IN ('anon', 'authenticated') 
ORDER BY table_name, grantee;