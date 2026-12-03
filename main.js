import './style.css';

const slides = [
  `
    <section class="slide cover-slide" aria-label="หน้า 1 หน้าปก">
      <div class="cover-copy">
        <p class="eyebrow"><span class="eyebrow-mark"></span> พระมหากษัตริย์แห่งกรุงศรีอยุธยา</p>
        <h1>สมเด็จพระ<br /><em>นเรศวรมหาราช</em></h1>
        <p class="cover-subtitle">กษัตริย์นักรบผู้กอบกู้เอกราช<br class="desktop-break" /> แผ่นดินไทย</p>
        <div class="cover-rule"><span>❖</span></div>
        <div class="topic-list" aria-label="หัวข้อหลักทั้งสี่">
          <span><b>๑</b> ประวัติ</span><span><b>๒</b> วีรกรรม</span><span><b>๓</b> คุณงามความดี</span><span><b>๔</b> เพลงที่เกี่ยวข้องสำหรับกลุ่มร้องเพลง</span>
        </div>
        <button class="start-button" data-go="1" type="button"><span>เริ่มนำเสนอ</span><span class="button-arrow" aria-hidden="true">→</span></button>
      </div>
      <figure class="hero-figure">
        <div class="portrait-frame"><img src="/images/king-naresuan.jpg" alt="พระบรมราชานุสาวรีย์สมเด็จพระนเรศวรมหาราชทรงหลั่งทักษิโณทก" /></div>
        <div class="portrait-caption"><span class="caption-line"></span><span>พระบรมราชานุสาวรีย์ · มหาวิทยาลัยนเรศวร</span></div>
        <a class="image-credit" href="https://commons.wikimedia.org/wiki/File:KingNU.jpg" target="_blank" rel="noreferrer">ภาพถ่าย: Mixvasuvadh · Wikimedia Commons ↗</a>
      </figure>
      <div class="cover-watermark" aria-hidden="true">❖</div>
    </section>
  `,
  `
    <section class="slide content-slide overview-slide" aria-label="หน้า 2 ภาพรวมเนื้อหา">
      <div class="section-heading"><p class="eyebrow"><span class="eyebrow-mark"></span> เส้นทางการนำเสนอ</p><h2>เรื่องราวของกษัตริย์นักรบ<br /><em>ใน ๔ บทสำคัญ</em></h2><p class="section-intro">จากวัยเยาว์บนเส้นทางแห่งการเรียนรู้ สู่พระราชกรณียกิจที่ฝากไว้ในหน้าประวัติศาสตร์</p></div>
      <div class="overview-grid">
        <article class="overview-card"><span class="card-number">๐๑</span><div class="card-icon icon-crown" aria-hidden="true">♛</div><h3>พระราชประวัติ</h3><p>วัยเยาว์ การศึกษาในหงสาวดี และเส้นทางสู่บัลลังก์</p><span class="card-foot">จุดเริ่มต้น · หน้า ๓</span></article>
        <article class="overview-card"><span class="card-number">๐๒</span><div class="card-icon icon-sword" aria-hidden="true">⚔</div><h3>วีรกรรมกู้ชาติ</h3><p>เหตุการณ์สำคัญที่นำไปสู่อิสรภาพและการปกป้องบ้านเมือง</p><span class="card-foot">ศึกและชัยชนะ · หน้า ๔–๕</span></article>
        <article class="overview-card"><span class="card-number">๐๓</span><div class="card-icon icon-temple" aria-hidden="true">⌂</div><h3>คุณงามความดี</h3><p>ความมั่นคง การปกครอง และความมั่งคั่งของกรุงศรีอยุธยา</p><span class="card-foot">พระราชกรณียกิจ · หน้า ๖</span></article>
        <article class="overview-card"><span class="card-number">๐๔</span><div class="card-icon icon-music" aria-hidden="true">♫</div><h3>บทเพลงแห่งความกล้า</h3><p>บทเพลงที่ชวนรำลึกและร่วมถ่ายทอดเรื่องราวเป็นหมู่คณะ</p><span class="card-foot">เพลงที่เกี่ยวข้อง · หน้า ๗–๘</span></article>
      </div>
      <div class="slide-aside"><span class="aside-line"></span> ภาพรวมเนื้อหาการนำเสนอ</div>
    </section>
  `,
  `
    <section class="slide content-slide biography-slide" aria-label="หน้า 3 พระราชประวัติ">
      <div class="section-heading compact-heading"><p class="eyebrow"><span class="eyebrow-mark"></span> บทที่ ๑ · พระราชประวัติ</p><h2>จากพระองค์ดำ<br /><em>สู่พระมหากษัตริย์แห่งอยุธยา</em></h2></div>
      <div class="bio-layout">
        <div class="bio-timeline">
          <article class="bio-moment"><span class="moment-pin">๑</span><div><span class="moment-label">พระราชสมภพ · พ.ศ. ๒๐๙๘</span><h3>พระราชวังจันทน์ เมืองพิษณุโลก</h3><p>พระราชโอรสในสมเด็จพระมหาธรรมราชาธิราชและพระวิสุทธิกษัตรีย์ มีพระนามเดิมว่า <strong>“พระองค์ดำ”</strong></p></div></article>
          <article class="bio-moment"><span class="moment-pin">๒</span><div><span class="moment-label">วัยเยาว์ · ๙ พรรษา</span><h3>องค์ประกัน ณ กรุงหงสาวดี</h3><p>ประทับอยู่เป็นเวลานาน ๖ ปี ทรงเรียนรู้ยุทธวิธีและพิชัยสงครามของพม่าอย่างลึกซึ้ง</p></div></article>
          <article class="bio-moment"><span class="moment-pin">๓</span><div><span class="moment-label">เสด็จขึ้นครองราชย์ · พ.ศ. ๒๑๓๓</span><h3>พระชนมายุ ๓๕ พรรษา</h3><p>เสด็จขึ้นครองราชย์เป็นพระมหากษัตริย์แห่งกรุงศรีอยุธยา</p></div></article>
        </div>
        <aside class="bio-quote"><span class="quote-mark">“</span><p>เส้นทางชีวิตที่หล่อหลอม<br />พระปรีชาสามารถและความกล้าหาญ</p><span class="quote-rule"></span><span class="quote-caption">พระราชประวัติ · ลำดับเหตุการณ์</span></aside>
      </div>
    </section>
  `,
  `
    <section class="slide content-slide timeline-slide" aria-label="หน้า 4 วีรกรรมกู้ชาติ ไทม์ไลน์">
      <div class="section-heading compact-heading"><p class="eyebrow"><span class="eyebrow-mark"></span> บทที่ ๒ · วีรกรรมกู้ชาติ</p><h2>หมุดหมายแห่งอิสรภาพ<br /><em>และการปกป้องแผ่นดิน</em></h2></div>
      <div class="event-timeline">
        <article class="event-card"><span class="event-year">พ.ศ. ๒๑๒๗</span><span class="event-index">01</span><div class="event-glyph">◈</div><h3>ประกาศอิสรภาพ<br />ณ เมืองแครง</h3><p>ทรงหลั่งน้ำทักษิโณทก ประกาศตัดขาดความสัมพันธ์กับกรุงหงสาวดี</p></article>
        <article class="event-card"><span class="event-year">พ.ศ. ๒๑๒๗</span><span class="event-index">02</span><div class="event-glyph">⌁</div><h3>ศึกแม่น้ำสะโตง</h3><p>ทรงใช้พระแสงปืนต้นยิงข้ามแม่น้ำ ถูกสุรกรรมาจนเสียชีวิต</p></article>
        <article class="event-card"><span class="event-year">พ.ศ. ๒๑๒๙</span><span class="event-index">03</span><div class="event-glyph">⚔</div><h3>คาบพระแสงดาบ<br />ปีนค่าย</h3><p>ทรงนำทหารบุกเข้าตีค่ายพระเจ้าหงสาวดีด้วยพระองค์เอง</p></article>
        <article class="event-card"><span class="event-year">พ.ศ. ๒๑๓๕</span><span class="event-index">04</span><div class="event-glyph">♞</div><h3>สงครามยุทธหัตถี</h3><p>ทรงมีชัยเหนือพระมหาอุปราชา ณ ตำบลหนองสาหร่าย</p></article>
      </div>
      <div class="timeline-rail" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <p class="timeline-footnote">สี่เหตุการณ์สำคัญ · เรื่องเล่าการกอบกู้เอกราชและชัยชนะ</p>
    </section>
  `,
  `
    <section class="slide content-slide elephant-slide" aria-label="หน้า 5 มหาวีรกรรมยุทธหัตถี">
      <div class="section-heading compact-heading"><p class="eyebrow"><span class="eyebrow-mark"></span> บทที่ ๒ · มหาวีรกรรมยุทธหัตถี</p><h2>เผชิญหน้ากลางสมรภูมิ<br /><em>ศักดิ์ศรีบนหลังช้าง</em></h2></div>
      <div class="elephant-layout">
        <div class="battle-card">
          <div class="battle-symbol" aria-hidden="true"><span>♞</span><i></i></div>
          <span class="battle-kicker">พ.ศ. ๒๑๓๕ · หนองสาหร่าย</span>
          <p class="battle-lead">ช้างทรง <strong>เจ้าพระยาไชยานุภาพ</strong> ตกมัน วิ่งฝ่าเข้าไปกลางวงล้อมข้าศึก</p>
          <p>สมเด็จพระนเรศวรมหาราชทรงประกาศท้าพระมหาอุปราชาแห่งหงสาวดีให้ทำยุทธหัตถีอย่างสมพระเกียรติ ก่อนทรงฟันจนสิ้นพระชนม์บนคอช้างด้วย <strong>พระแสงของ้าวแสนพลพ่าย</strong></p>
        </div>
        <aside class="victory-panel"><div class="victory-seal">ชัย<br />ชนะ</div><span class="victory-label">ผลของสงคราม</span><h3>ชัยชนะที่ถูกจดจำ</h3><p>เรื่องเล่าระบุว่าพม่าไม่กล้ายกทัพมารุกรานไทยอีกนานนับร้อยปี และเหตุการณ์นี้นำไปสู่การกำหนด <strong>วันกองทัพไทย · ๑๘ มกราคม</strong></p><span class="victory-rule"></span><span class="victory-note">พระปรีชาสามารถ · พระเกียรติยศ · ความกล้าหาญ</span></aside>
      </div>
    </section>
  `,
  `
    <section class="slide content-slide achievements-slide" aria-label="หน้า 6 คุณงามความดีและพระราชกรณียกิจ">
      <div class="section-heading compact-heading"><p class="eyebrow"><span class="eyebrow-mark"></span> บทที่ ๓ · คุณงามความดีและพระราชกรณียกิจ</p><h2>ฟื้นฟูบ้านเมืองให้มั่นคง<br /><em>ทั้งภายในและภายนอก</em></h2></div>
      <div class="achievement-list">
        <article class="achievement-card"><div class="achievement-number">๑</div><div class="achievement-icon">◈</div><div class="achievement-copy"><span>ด้านที่หนึ่ง</span><h3>ความมั่นคง</h3><p>ขยายพระราชอาณาเขตออกไปอย่างกว้างขวาง ทำให้กรุงศรีอยุธยาเข้มแข็งและเป็นปึกแผ่นสูงสุด</p></div><div class="achievement-line"></div></article>
        <article class="achievement-card"><div class="achievement-number">๒</div><div class="achievement-icon">⌘</div><div class="achievement-copy"><span>ด้านที่สอง</span><h3>การปกครอง</h3><p>จัดระเบียบหัวเมืองใหม่ และควบคุมอำนาจของเจ้าเมืองอย่างรัดกุมเพื่อป้องกันการกบฏ</p></div><div class="achievement-line"></div></article>
        <article class="achievement-card"><div class="achievement-number">๓</div><div class="achievement-icon">✣</div><div class="achievement-copy"><span>ด้านที่สาม</span><h3>เศรษฐกิจและการต่างประเทศ</h3><p>ฟื้นฟูการค้าสำเภากับจีน ญี่ปุ่น และชาติตะวันตก เช่น โปรตุเกสและสเปน สร้างความมั่งคั่งหลังยุคสงคราม</p></div><div class="achievement-line"></div></article>
      </div>
    </section>
  `,
  `
    <section class="slide content-slide songs-slide" aria-label="หน้า 7 บทเพลงที่เกี่ยวข้อง">
      <div class="section-heading compact-heading"><p class="eyebrow"><span class="eyebrow-mark"></span> บทที่ ๔ · สำหรับกลุ่มร้องเพลง</p><h2>บทเพลงที่ถ่ายทอด<br /><em>ความกล้าหาญและความรักชาติ</em></h2></div>
      <div class="song-grid">
        <article class="song-card song-feature"><div class="song-topline"><span>๑</span><span class="song-type">ปลุกใจ · เล่าเรื่อง</span></div><div class="record-icon">♫</div><h3>พระนเรศวรมหาราช</h3><p class="song-artist">คาราบาว</p><p>จังหวะหนักแน่น ถ่ายทอดเรื่องการประกาศอิสรภาพและยุทธหัตถีได้ครบถ้วน</p><span class="song-listen">เพลงเด่นของการนำเสนอ</span></article>
        <article class="song-card"><div class="song-topline"><span>๒</span><span class="song-type">ร่วมสมัย</span></div><div class="record-icon">♪</div><h3>ก้านกล้วย</h3><p class="song-artist">ประกอบภาพยนตร์</p><p>จังหวะเข้าถึงง่าย สื่อถึงความผูกพันระหว่างพระองค์กับช้างทรง</p></article>
        <article class="song-card"><div class="song-topline"><span>๓</span><span class="song-type">เทิดพระเกียรติ</span></div><div class="record-icon">♬</div><h3>เพลงเทิดพระเกียรติ<br />สมเด็จพระนเรศวรฯ</h3><p>จังหวะช้า ซาบซึ้ง เหมาะสำหรับขับร้องรำลึกพระมหากรุณาธิคุณ</p></article>
        <article class="song-card"><div class="song-topline"><span>๔</span><span class="song-type">ปลุกใจประวัติศาสตร์</span></div><div class="record-icon">♫</div><h3>เลือดสุพรรณ<br /><span>/ ต้นตระกูลไทย</span></h3><p>สื่อถึงความรักชาติและความสามัคคีของคนไทยในยุคอยุธยา</p></article>
      </div>
      <p class="song-note"><span>♫</span> เลือกบทเพลงที่เหมาะกับน้ำเสียงและการแบ่งหน้าที่ของสมาชิกในกลุ่ม</p>
    </section>
  `,
  `
    <section class="slide content-slide highlight-slide" aria-label="หน้า 8 เพลงพระนเรศวรมหาราช ของวงคาราบาว">
      <div class="highlight-backdrop" aria-hidden="true">♫</div>
      <div class="highlight-heading"><p class="eyebrow"><span class="eyebrow-mark"></span> บทที่ ๔ · เพลงไฮไลต์จากวงคาราบาว</p><span class="highlight-tag">ศิลปิน · คาราบาว</span></div>
      <h2>พระนเรศวรมหาราช</h2>
      <p class="highlight-subtitle">เพลงของวงคาราบาวที่ชวนย้อนสู่การประกาศอิสรภาพ ณ เมืองแครง พ.ศ. ๒๑๒๗</p>
      <div class="history-beats" aria-label="บริบททางประวัติศาสตร์ที่กล่าวถึงในเพลง"><span><b>พ.ศ. ๒๑๒๗</b> เมืองแครง</span><i aria-hidden="true">→</i><span>ประกาศอิสรภาพ</span><i aria-hidden="true">→</i><span>กอบกู้แผ่นดิน</span></div>
      <div class="song-presentation-grid">
        <section class="lyric-panel" aria-label="เนื้อเพลงเต็มที่ผู้ใช้ส่งมา">
          <div class="lyric-reader-top"><span class="lyric-label">เนื้อเพลงเต็ม · เลื่อนอ่านได้</span><span class="lyric-credit">เรียงตามข้อความที่ส่งมา</span></div>
          <div class="lyric-scroll" tabindex="0" role="region" aria-label="เนื้อเพลงพระนเรศวรมหาราชของคาราบาว">
            <blockquote>
              <p class="lyric-stanza">ดาบน้ำพี้ต้องตีหมื่นค้อน<br />โดนไฟร้อนสุมเผาพันครั้ง<br />ราดน้ำเย็นร้อยรวมพลัง<br />เติมความขลังเสกคาถาเวทมนต์ เพี้ยง</p>
              <p class="lyric-stanza lyric-refrain">ฟันลงไปทีเดียว ถึงขาดสะพายแล่ง<br />ฟันลงไปด้วยแรงกู้ชาติ<br />ฟันลงไปด้วยความกล้าหาญ และองอาจ<br />เอกราชคืนจากยุทธหัตถี</p>
              <p class="lyric-stanza">เกิดเป็นคนได้โดนเยี่ยงดาบ<br />ถูกแช่งสาปกดขี่ปี้ป่น<br />ย่อมกล้าแกร่งกลายเป็นจอมพล<br />เป็นจอมพลจักรพรรดิเกรียงไกร</p>
              <p class="lyric-stanza lyric-refrain">ฟันลงไปทีเดียว ถึงขาดสะพายแล่ง<br />ฟันลงไปด้วยแรงกู้ชาติ<br />ฟันลงไปด้วยความกล้าหาญ และองอาจ<br />เอกราชคืนจากยุทธหัตถี</p>
              <p class="lyric-stanza">มุ่งกู้อโยธยา ศรีรามเทพนคร<br />เรียนรู้เขาไปก่อน เราอ่อนแอไม่ผลีผลาม<br />มุ่งกู้อโยธยา ศรีรามเทพนคร<br />หงสาถูกสั่งสอน ด้วยพระกรพระองค์ดำ</p>
              <p class="lyric-stanza">พระนเรศวร พระองค์ดำ<br />พระนเรศวร พระนเรศวรมหาราช มหาราชา</p>
              <p class="lyric-stanza">ปวงเทพเป็นพยาน<br />พระเจ้าหงสาประพฤติพาลคิดทำร้ายเรา<br />สืบแต่วันนี้ไป อโยธยากับหงสา<br />มิได้เป็นปฐพีเดียวกัน<br />ขาดกันแต่บัดนี้ ชั่วกัลปาวสาน</p>
              <p class="lyric-stanza">ไม่เคยกลัวเป็นตัวจำนำ<br />หมั่นเคี่ยวกล่ำฝึกศาสตราวุธ<br />หกพรรษาเพียงพอพิสูจน์<br />เชี่ยวชาญยุทธพิชัยสงคราม</p>
              <p class="lyric-stanza">เสือคืนถ้ำ คิดชำระแค้น<br />ปลดปล่อยแดนให้พ้นการจองจำ<br />มังสามเกียดหรือจะสู้องค์ดำ<br />ในสงครามยุทธหัตถี<br />มังสามเกียดหรือจะสู้องค์ดำ<br />ในสงคราม ยุทธหัตถี</p>
              <p class="lyric-stanza lyric-refrain">ฟันลงไปทีเดียว ถึงขาดสะพายแล่ง<br />ฟันลงไปด้วยแรงกู้ชาติ<br />ฟันลงไปด้วยความกล้าหาญ และองอาจ<br />เอกราชคืนจากยุทธหัตถี</p>
              <p class="lyric-stanza lyric-refrain">ฟันลงไปทีเดียว ถึงขาดสะพายแล่ง<br />ฟันลงไปด้วยแรงกู้ชาติ<br />ฟันลงไปด้วยความกล้าหาญ และองอาจ<br />เอกราชคืนจากยุทธหัตถี</p>
              <p class="lyric-stanza lyric-refrain">ฟันลงไปทีเดียว ถึงขาดสะพายแล่ง<br />ฟันลงไปด้วยแรงกู้ชาติ<br />ฟันลงไปด้วยความกล้าหาญ และองอาจ<br />เอกราชคืนจากยุทธหัตถี</p>
              <p class="lyric-stanza lyric-refrain">ฟันลงไปทีเดียว ถึงขาดสะพายแล่ง<br />ฟันลงไปด้วยแรงกู้ชาติ<br />ฟันลงไปด้วยความกล้าหาญ และองอาจ<br />เอกราชคืนสู่พระนเรศวร มหาราชา</p>
            </blockquote>
          </div>
        </section>
        <aside class="song-side-notes">
          <div class="history-card"><span class="group-label">บริบททางประวัติศาสตร์</span><p>เนื้อเพลงเชื่อมเมืองแครงและการประกาศอิสรภาพเข้ากับการกอบกู้แผ่นดิน ก่อนพาเรื่องไปสู่สงครามยุทธหัตถี</p><div class="history-card-rule"></div><span class="history-card-note">เมืองแครง → อิสรภาพ → ยุทธหัตถี</span></div>
          <div class="group-plan"><div class="group-icon">♫</div><div><span class="group-label">แนวทางการร้องของกลุ่ม</span><p>แบ่งบทเดี่ยวสำหรับเล่าเรื่อง แล้วร้องประสานเสียงพร้อมกันในท่อนฮุก “ฟันลงไป...”</p></div><div class="voice-tags"><span>เดี่ยว · เล่าเรื่อง</span><span>พร้อมกัน · ท่อนฮุก</span></div></div>
        </aside>
      </div>
    </section>
  `,
  `
    <section class="slide closing-slide" aria-label="หน้า 9 ปิดการนำเสนอ">
      <div class="closing-ornament top-ornament" aria-hidden="true">❖ ───────── ❖</div>
      <div class="closing-content"><div class="closing-seal">น</div><p class="eyebrow">น้อมรำลึกในพระมหากรุณาธิคุณ</p><h2>สมเด็จพระนเรศวร<br /><em>มหาราช</em></h2><div class="closing-divider"><span>✦</span></div><p class="closing-message">วีรกษัตริย์ผู้เสียสละ<br />เพื่อแผ่นดินไทย</p><p class="thank-you">ขอบคุณผู้รับชมรับฟัง</p><button class="start-button home-button" data-go="0" type="button"><span>กลับไปหน้าแรก</span><span class="button-arrow" aria-hidden="true">↗</span></button></div>
      <div class="closing-ornament bottom-ornament" aria-hidden="true">───────── ❖ ─────────</div>
    </section>
  `,
];

const stage = document.querySelector('#slideStage');
const counter = document.querySelector('#slideCounter');
const progress = document.querySelector('#progressFill');
const previousButton = document.querySelector('#previousButton');
const nextButton = document.querySelector('#nextButton');
let currentSlide = 0;

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(slides.length - 1, index));
  stage.innerHTML = slides[currentSlide];
  stage.setAttribute('aria-label', `สไลด์ ${currentSlide + 1} จาก ${slides.length}`);
  counter.textContent = `${currentSlide + 1} / ${slides.length}`;
  progress.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;
  previousButton.disabled = currentSlide === 0;
  nextButton.disabled = currentSlide === slides.length - 1;
  previousButton.setAttribute('aria-disabled', String(currentSlide === 0));
  nextButton.setAttribute('aria-disabled', String(currentSlide === slides.length - 1));
  stage.querySelectorAll('[data-go]').forEach((button) => {
    button.addEventListener('click', () => showSlide(Number(button.dataset.go)));
  });
}

previousButton.addEventListener('click', () => showSlide(currentSlide - 1));
nextButton.addEventListener('click', () => showSlide(currentSlide + 1));
document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(currentSlide + 1);
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showSlide(currentSlide - 1);
  }
});

showSlide(0);
