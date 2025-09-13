import React, { useState, useRef, useEffect } from 'react';
import Terminal from './Terminal';
import CodeEditor from './CodeEditor';
import { UserStatus } from './UserStatus';

interface SplitLayoutProps {
  className?: string;
}

const SplitLayout: React.FC<SplitLayoutProps> = ({ className = '' }) => {
  const [splitRatio, setSplitRatio] = useState(50); // 左右分屏比例
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVerticalSplit, setIsVerticalSplit] = useState(true); // true: 左右分屏, false: 上下分屏

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    
    let newRatio;
    if (isVerticalSplit) {
      // 左右分屏
      const x = e.clientX - rect.left;
      newRatio = (x / rect.width) * 100;
    } else {
      // 上下分屏
      const y = e.clientY - rect.top;
      newRatio = (y / rect.height) * 100;
    }
    
    // 限制分屏比例在 20% 到 80% 之间
    newRatio = Math.max(20, Math.min(80, newRatio));
    setSplitRatio(newRatio);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = isVerticalSplit ? 'col-resize' : 'row-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging, isVerticalSplit]);

  const toggleSplitDirection = () => {
    setIsVerticalSplit(!isVerticalSplit);
    setSplitRatio(50); // 重置比例
  };

  return (
    <div className={`h-full w-full bg-gray-900 ${className}`}>
      {/* 工具栏 */}
      <div className="h-8 bg-gray-800 border-b border-gray-700 flex items-center px-3">
        <div className="flex items-center space-x-2">
          {/* tmux风格的窗口标识 */}
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          
          <div className="text-gray-400 text-xs font-mono ml-4">
            [0] terminal-coding
          </div>
        </div>
        
        <div className="flex-1"></div>
        
        {/* 用户状态 */}
        <UserStatus />
        
        {/* 分屏控制按钮 */}
        <div className="flex items-center space-x-2 ml-4">
          <button
            onClick={toggleSplitDirection}
            className="text-gray-400 hover:text-white text-xs font-mono px-2 py-1 rounded hover:bg-gray-700 transition-colors"
            title={isVerticalSplit ? '切换到上下分屏' : '切换到左右分屏'}
          >
            {isVerticalSplit ? '⫿' : '⫾'}
          </button>
          
          <div className="text-gray-500 text-xs font-mono">
            {Math.round(splitRatio)}% | {Math.round(100 - splitRatio)}%
          </div>
        </div>
      </div>

      {/* 分屏容器 */}
      <div 
        ref={containerRef}
        className={`h-[calc(100%-2rem)] flex ${isVerticalSplit ? 'flex-row' : 'flex-col'} relative`}
      >
        {/* 左侧/上侧面板 - 终端 */}
        <div 
          className="bg-black border-r border-gray-700 overflow-hidden"
          style={{
            [isVerticalSplit ? 'width' : 'height']: `${splitRatio}%`
          }}
        >
          <div className="h-full flex flex-col">
            {/* 面板标题栏 */}
            <div className="h-6 bg-gray-800 border-b border-gray-700 flex items-center px-2">
              <div className="text-green-400 text-xs font-mono">● terminal</div>
              <div className="flex-1"></div>
              <div className="text-gray-500 text-xs font-mono">bash</div>
            </div>
            
            {/* 终端内容 */}
            <div className="flex-1">
              <Terminal />
            </div>
          </div>
        </div>

        {/* 分割线 */}
        <div
          className={`bg-gray-700 hover:bg-gray-600 transition-colors cursor-${isVerticalSplit ? 'col' : 'row'}-resize flex items-center justify-center group`}
          style={{
            [isVerticalSplit ? 'width' : 'height']: '4px'
          }}
          onMouseDown={handleMouseDown}
        >
          <div className={`bg-gray-500 group-hover:bg-gray-400 transition-colors ${
            isVerticalSplit ? 'w-0.5 h-8' : 'h-0.5 w-8'
          }`}></div>
        </div>

        {/* 右侧/下侧面板 - 代码编辑器 */}
        <div 
          className="bg-gray-900 overflow-hidden"
          style={{
            [isVerticalSplit ? 'width' : 'height']: `${100 - splitRatio}%`
          }}
        >
          <div className="h-full flex flex-col">
            {/* 面板标题栏 */}
            <div className="h-6 bg-gray-800 border-b border-gray-700 flex items-center px-2">
              <div className="text-blue-400 text-xs font-mono">● editor</div>
              <div className="flex-1"></div>
              <div className="text-gray-500 text-xs font-mono">solution.js</div>
            </div>
            
            {/* 代码编辑器 */}
            <div className="flex-1 bg-gray-900">
              <CodeEditor
                value={`// 欢迎使用 Vibe Coding 编程挑战平台
// 在这里编写你的解决方案

function solution() {
    // 你的代码
    return "Hello, World!";
}

// 测试你的解决方案
console.log(solution());`}
                language="javascript"
                theme="vs-dark"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 状态栏 */}
      <div className="h-6 bg-gray-800 border-t border-gray-700 flex items-center px-3 text-xs font-mono text-gray-400">
        <div className="flex items-center space-x-4">
          <span>Session: terminal-coding</span>
          <span>•</span>
          <span>Split: {isVerticalSplit ? 'Vertical' : 'Horizontal'}</span>
          <span>•</span>
          <span>Panes: 2</span>
        </div>
        
        <div className="flex-1"></div>
        
        <div className="flex items-center space-x-4">
          <span>Ctrl+B + % 垂直分屏</span>
          <span>•</span>
          <span>Ctrl+B + \" 水平分屏</span>
        </div>
      </div>
    </div>
  );
};

export default SplitLayout;