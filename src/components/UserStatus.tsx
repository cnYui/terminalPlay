import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { LoginModal } from './LoginModal'
import { User, LogOut, Settings, Trophy, Star } from 'lucide-react'

export function UserStatus() {
  const { user, loading, signOut } = useAuth()
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    setShowUserMenu(false)
  }

  if (loading) {
    return (
      <div className="flex items-center space-x-2 text-gray-400">
        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-400"></div>
        <span className="text-sm">加载中...</span>
      </div>
    )
  }

  if (!user) {
    return (
      <>
        <button
          onClick={() => setShowLoginModal(true)}
          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors"
        >
          <User size={16} />
          <span>登录</span>
        </button>
        
        <LoginModal 
          isOpen={showLoginModal} 
          onClose={() => setShowLoginModal(false)} 
        />
      </>
    )
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowUserMenu(!showUserMenu)}
        className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition-colors"
      >
        <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
          <User size={14} />
        </div>
        <span className="text-sm font-medium">{user.username || user.email}</span>
      </button>

      {showUserMenu && (
        <div className="absolute right-0 mt-2 w-64 bg-gray-900 border border-gray-600 rounded-lg shadow-lg z-50">
          {/* User Info */}
          <div className="p-4 border-b border-gray-600">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <User size={20} />
              </div>
              <div>
                <div className="font-medium text-white">{user.username || '用户'}</div>
                <div className="text-sm text-gray-400">{user.email}</div>
              </div>
            </div>
            
            {/* User Stats */}
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="bg-gray-800 rounded-md p-2">
                <div className="text-green-400 font-bold">{user.total_score || 0}</div>
                <div className="text-xs text-gray-400">积分</div>
              </div>
              <div className="bg-gray-800 rounded-md p-2">
                <div className="text-blue-400 font-bold">{user.challenges_completed || 0}</div>
                <div className="text-xs text-gray-400">完成</div>
              </div>
              <div className="bg-gray-800 rounded-md p-2">
                <div className="text-yellow-400 font-bold">{user.current_streak || 0}</div>
                <div className="text-xs text-gray-400">连击</div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:bg-gray-800 transition-colors">
              <Trophy size={16} />
              <span>我的成就</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:bg-gray-800 transition-colors">
              <Star size={16} />
              <span>收藏的题目</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:bg-gray-800 transition-colors">
              <Settings size={16} />
              <span>设置</span>
            </button>
          </div>

          {/* Sign Out */}
          <div className="border-t border-gray-600 py-2">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center space-x-3 px-4 py-2 text-red-400 hover:bg-gray-800 transition-colors"
            >
              <LogOut size={16} />
              <span>退出登录</span>
            </button>
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {showUserMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </div>
  )
}