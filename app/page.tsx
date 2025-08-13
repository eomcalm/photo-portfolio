'use client'
import { useState } from 'react'

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('전체')
  const [lightboxImage, setLightboxImage] = useState(null)

  // 사진 데이터 배열
  const photos = [
    { src: '/images/portrait1.jpg', category: '인물', alt: '인물 사진 1' },
    { src: '/images/landscape1.jpg', category: '풍경', alt: '풍경 사진 1' },
    { src: '/images/wedding1.jpg', category: '웨딩', alt: '웨딩 사진 1' },
    { src: '/images/portrait2.jpg', category: '인물', alt: '인물 사진 2' },
    { src: '/images/landscape2.jpg', category: '풍경', alt: '풍경 사진 2' },
    { src: '/images/wedding2.jpg', category: '웨딩', alt: '웨딩 사진 2' },
  ]

  // 필터링된 사진들
  const filteredPhotos = selectedCategory === '전체' 
    ? photos 
    : photos.filter(photo => photo.category === selectedCategory)

  return (
    <div>
      {/* 헤더 네비게이션 */}
      <nav style={{
        padding: '20px 50px',
        borderBottom: '1px solid #eee',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h2 style={{ margin: 0, fontSize: '24px' }}>Portfolio</h2>
        <div style={{ display: 'flex', gap: '30px' }}>
          <a href="#" style={{ textDecoration: 'none', color: '#333' }}>Home</a>
          <a href="#" style={{ textDecoration: 'none', color: '#333' }}>Gallery</a>
          <a href="#" style={{ textDecoration: 'none', color: '#333' }}>About</a>
          <a href="#" style={{ textDecoration: 'none', color: '#333' }}>Contact</a>
        </div>
      </nav>

      {/* 메인 콘텐츠 */}
      <div style={{
        padding: '100px 50px',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px', fontWeight: '300' }}>
          사진으로 담는 순간들
        </h1>
        <p style={{ fontSize: '18px', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
          인물, 풍경, 그리고 특별한 날들의 아름다운 순간을 포착합니다.
        </p>
      </div>

      {/* 갤러리 섹션 */}
      <div style={{ padding: '50px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '32px', fontWeight: '300' }}>
          Gallery
        </h2>
        
        {/* 카테고리 필터 */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '40px',
          display: 'flex',
          justifyContent: 'center',
          gap: '30px'
        }}>
          {['전체', '인물', '풍경', '웨딩'].map(category => (
            <button 
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{ 
                padding: '10px 20px', 
                border: '1px solid #333', 
                background: selectedCategory === category ? '#333' : 'white',
                color: selectedCategory === category ? 'white' : '#333',
                cursor: 'pointer'
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 사진 그리드 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {filteredPhotos.map((photo, index) => (
            <img 
              key={index}
              src={photo.src} 
              alt={photo.alt} 
              onClick={() => setLightboxImage(photo)}  // 클릭 이벤트 추가!
              style={{ 
                width: '100%', 
                height: '300px', 
                objectFit: 'cover',
                objectPosition: 'top',
                cursor: 'pointer',
                transition: 'transform 0.2s',  // 호버 효과
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            />
          ))}
        </div>
      </div>
{/* About 섹션 - 갤러리 섹션 </div> 아래에 추가 */}
<div style={{ 
  padding: '100px 50px', 
  backgroundColor: '#f8f8f8',
  textAlign: 'center'
}}>
  <h2 style={{ fontSize: '32px', fontWeight: '300', marginBottom: '30px' }}>
    About
  </h2>
  <div style={{ maxWidth: '800px', margin: '0 auto' }}>
    <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#666', marginBottom: '30px' }}>
      안녕하세요, 사진작가 [이름]입니다. 
      인물의 자연스러운 순간, 아름다운 풍경, 그리고 특별한 날의 감동을 담아내는 것이 저의 열정입니다.
    </p>
    <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#666', marginBottom: '30px' }}>
      10년간의 사진 경험을 바탕으로 고객님의 소중한 순간들을 영원히 기억될 작품으로 만들어드립니다.
    </p>
    <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '40px' }}>
      <div>
        <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>전문 분야</h3>
        <p style={{ color: '#666' }}>인물 촬영<br/>풍경 사진<br/>웨딩 촬영</p>
      </div>
      <div>
        <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>경력</h3>
        <p style={{ color: '#666' }}>10년<br/>500+ 프로젝트<br/>다수 수상</p>
      </div>
    </div>
  </div>
</div>

{/* Contact 섹션 */}
<div style={{ 
  padding: '100px 50px',
  textAlign: 'center'
}}>
  <h2 style={{ fontSize: '32px', fontWeight: '300', marginBottom: '30px' }}>
    Contact
  </h2>
  <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px' }}>
    촬영 문의나 상담이 필요하시면 언제든 연락해 주세요.
  </p>
  
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    gap: '60px',
    maxWidth: '600px',
    margin: '0 auto',
    flexWrap: 'wrap'
  }}>
    <div>
      <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>📧 Email</h3>
      <p style={{ color: '#666' }}>contact@photographer.com</p>
    </div>
    <div>
      <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>📱 Phone</h3>
      <p style={{ color: '#666' }}>010-1234-5678</p>
    </div>
    <div>
      <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>📍 Location</h3>
      <p style={{ color: '#666' }}>서울, 대한민국</p>
    </div>
  </div>

  {/* 간단한 문의 폼 */}
  <div style={{ 
    maxWidth: '500px', 
    margin: '50px auto 0',
    textAlign: 'left'
  }}>
    <h3 style={{ textAlign: 'center', marginBottom: '30px' }}>빠른 문의</h3>
    <input 
      type="text" 
      placeholder="이름"
      style={{
        width: '100%',
        padding: '15px',
        marginBottom: '15px',
        border: '1px solid #ddd',
        fontSize: '16px'
      }}
    />
    <input 
      type="email" 
      placeholder="이메일"
      style={{
        width: '100%',
        padding: '15px',
        marginBottom: '15px',
        border: '1px solid #ddd',
        fontSize: '16px'
      }}
    />
    <textarea 
      placeholder="문의 내용"
      rows="5"
      style={{
        width: '100%',
        padding: '15px',
        marginBottom: '20px',
        border: '1px solid #ddd',
        fontSize: '16px',
        resize: 'vertical'
      }}
    />
    <button style={{
      width: '100%',
      padding: '15px',
      backgroundColor: '#333',
      color: 'white',
      border: 'none',
      fontSize: '16px',
      cursor: 'pointer'
    }}>
      문의하기
    </button>
  </div>
</div>
      {/* 라이트박스 */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            cursor: 'pointer'
          }}
        >
          <img 
            src={lightboxImage.src}
            alt={lightboxImage.alt}
            style={{
              maxWidth: '90%',
              maxHeight: '90%',
              objectFit: 'contain'
            }}
          />
          <button 
            onClick={() => setLightboxImage(null)}
            style={{
              position: 'absolute',
              top: '30px',
              right: '30px',
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '30px',
              cursor: 'pointer'
            }}
          >
            ×
          </button>
        </div>
      )}
    </div>
  )
}