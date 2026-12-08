import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { getSafeImageUrl } from '../../../services/safe-image.js';
import { FiAlertCircle } from 'react-icons/fi';

/**
 * 圖片小部件組件 - 用於在聊天機器人中顯示圖片
 * 包含加載狀態、錯誤處理和互動功能
 * 
 * @param {Object} props - 組件屬性
 * @returns {JSX.Element} 圖片小部件
 */
const ImageWidget = (props) => {
  // 解構屬性和狀態管理
  const { payload } = props;
  const imageUrl = getSafeImageUrl(payload?.src);
  const [isLoading, setIsLoading] = useState(true);  // 加載狀態
  const [hasError, setHasError] = useState(false);   // 錯誤狀態
  const [isZoomed, setIsZoomed] = useState(false);   // 縮放狀態
  
  /**
   * 在組件掛載時檢查是否有有效的圖片來源
   */
  useEffect(() => {
    if (!imageUrl) {
      setHasError(true);
      setIsLoading(false);
    }
  }, [imageUrl]);
  
  /**
   * 當沒有有效的圖片來源時顯示錯誤狀態
   */
  if (!imageUrl) {
    return (
      <div className="chat-image-error">
        <FiAlertCircle className="error-icon" />
        <span>無法載入圖片</span>
      </div>
    );
  }
  
  /**
   * 切換圖片的縮放狀態
   */
  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };
  
  return (
    <div 
      className={`chat-image-container ${isZoomed ? 'zoomed' : ''}`} 
      onClick={toggleZoom}
      role="button"
      aria-label={payload.alt || "聊天圖片"}
    >
      {/* 加載中狀態顯示 */}
      {isLoading && (
        <div className="chat-image-loading">
          <div className="image-spinner"></div>
          <span>正在載入圖片...</span>
        </div>
      )}
      
      {/* 圖片元素 */}
      <img 
        src={imageUrl}
        referrerPolicy="no-referrer" 
        alt={payload.alt || "聊天圖片"} 
        className={`chat-image ${hasError ? 'error' : ''} ${isLoading ? 'loading' : 'loaded'}`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
      />
      
      {/* 圖片控制項 - 僅在成功加載圖片時顯示 */}
      {!isLoading && !hasError && (
        <div className="chat-image-controls">
          <span className="image-caption">{payload.caption || '點擊圖片可放大'}</span>
        </div>
      )}
    </div>
  );
};

/**
 * 屬性驗證
 */
ImageWidget.propTypes = {
  payload: PropTypes.shape({
    src: PropTypes.string.isRequired,  // 圖片來源URL（必需）
    alt: PropTypes.string,            // 圖片替代文字
    caption: PropTypes.string         // 圖片說明文字
  })
};

export default ImageWidget;