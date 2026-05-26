ALTER TABLE hairstyle DROP CONSTRAINT IF EXISTS hairstyle_hairstyle_name_key;
ALTER TABLE hairstyle DROP CONSTRAINT IF EXISTS hairstyle_hairstyle_name_check;
ALTER TABLE beard_style DROP CONSTRAINT IF EXISTS beard_style_beard_style_name_key;
ALTER TABLE beard_style DROP CONSTRAINT IF EXISTS beard_style_beard_style_name_check;

DELETE FROM hairstyle;
DELETE FROM beard_style;

INSERT INTO hairstyle (
    hairstyle_name,
    hairstyle_description,
    suited_face_shape,
    suited_hair_type,
    suited_skin_tone,
    image_url,
    is_beard_style,
    suited_hair_length
) VALUES
    ('CREW_CUT', 'Classic short cut kept tight on sides and slightly longer on top', 'OVAL', 'WAVY', 'DARK', '/images/hairstyles/CrewCut.jpeg', false, 'MEDIUM'),
    ('BUZZ', 'Uniformly short all over, very low maintenance', 'SQUARE', 'WAVY', 'DARK', '/images/hairstyles/buzz-cut.jpeg', false, 'MEDIUM'),
    ('POMPADOUR', 'Volume on top swept back, faded or tapered sides', 'OVAL,HEART,OBLONG', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/pompadour-cut.jpeg', false, 'MEDIUM'),
    ('UNDERCUT', 'Disconnected look with shaved sides and long top', 'OVAL,SQUARE,DIAMOND', 'SILKY,NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/undercut.jpeg', false, 'MEDIUM,LONG'),
    ('SIDE_PART', 'Clean side parting with combed back look, timeless', 'OVAL,SQUARE,OBLONG', 'NORMAL,SILKY', 'FAIR,MEDIUM,DARK', '/images/hairstyles/side-part.jpeg', false, 'SHORT,MEDIUM'),
    ('QUIFF', 'Voluminous front with tapered sides, modern and stylish', 'ROUND', 'WAVY', 'DARK', '/images/hairstyles/quiff.jpeg', false, 'MEDIUM'),
    ('FRENCH_CROP', 'Short fringe with faded sides, very clean look', 'OVAL,ROUND,SQUARE', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/french-crop.jpeg', false, 'SHORT'),
    ('SLICK_BACK', 'All hair pushed back, sharp and professional', 'OVAL,SQUARE,OBLONG', 'SILKY,NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/slick-back.jpeg', false, 'MEDIUM,LONG'),
    ('TEXTURED_CROP', 'Messy textured top with skin fade, very trendy', 'OVAL,ROUND,SQUARE', 'CURLY,NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/textured-crop.jpeg', false, 'SHORT,MEDIUM'),
    ('FAUX_HAWK', 'Mohawk-inspired but toned down, edgy and bold', 'OVAL,SQUARE,OBLONG', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/faux-hawk.jpeg', false, 'SHORT,MEDIUM'),
    ('IVY_LEAGUE', 'Longer crew cut with side part, preppy look', 'OVAL,OBLONG,HEART', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/ivy-league.jpeg', false, 'SHORT'),
    ('MAN_BUN', 'Long hair tied into a bun, casual and relaxed', 'OVAL,SQUARE,OBLONG', 'SILKY,CURLY', 'FAIR,MEDIUM,DARK', '/images/hairstyles/man-bun.jpeg', false, 'LONG'),
    ('CAESAR_CUT', 'Short horizontal fringe, Roman-inspired classic', 'OVAL,ROUND,SQUARE', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/caesar-cut.jpeg', false, 'SHORT'),
    ('AFRO', 'Natural voluminous curls grown out, bold and confident', 'OVAL,OBLONG,HEART', 'CURLY', 'MEDIUM,DARK,DEEP', '/images/hairstyles/afro.jpeg', false, 'MEDIUM,LONG'),
    ('DREADLOCKS', 'Rope-like sections of hair, cultural and distinctive', 'OVAL,OBLONG', 'CURLY', 'MEDIUM,DARK', '/images/hairstyles/dreadlocks.jpeg', false, 'LONG'),
    ('SPIKY_HAIR', 'Gel-spiked tips, youthful and energetic', 'OVAL,ROUND,HEART', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/spiky.jpeg', false, 'SHORT'),
    ('BOWL_CUT', 'Straight fringe all around, making a comeback', 'OVAL,OBLONG,DIAMOND', 'NORMAL,SILKY', 'FAIR,MEDIUM,DARK', '/images/hairstyles/bowl-cut.jpeg', false, 'SHORT,MEDIUM'),
    ('FADE', 'Very high skin fade with any style on top', 'OVAL,ROUND,SQUARE', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/high-fade.jpeg', false, 'SHORT'),
    ('TAPER_FADE', 'Gradual fade from top to skin, clean and sharp', 'OVAL,SQUARE,HEART', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/taper-fade.jpeg', false, 'SHORT,MEDIUM'),
    ('HIGH_FADE', 'High fade with a sharp transition and clean finish', 'OVAL,ROUND,SQUARE', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/hairstyles/high-fade.jpeg', false, 'SHORT');

INSERT INTO beard_style (
    beard_style_name,
    beard_style_description,
    suited_face_shape,
    suited_hair_type,
    suited_skin_tone,
    image_url,
    suited_hair_length
) VALUES
    ('FULL_BEARD', 'A complete thick beard with full coverage on cheeks and chin', 'SQUARE', 'WAVY', 'DARK', '/images/beardstyles/full-beard.png', 'MEDIUM'),
    ('STUBBLE', 'Short barely visible facial hair for a rugged look', 'OVAL,SQUARE,HEART', 'WAVY', 'FAIR,MEDIUM,DARK', '/images/beardstyles/stubble.png', 'SHORT,MEDIUM,LONG'),
    ('VAN_DYKE', 'Thin long beard with handlebar mustache, stylish and distinctive', 'OBLONG,OVAL', 'SILKY,NORMAL', 'FAIR,MEDIUM', '/images/beardstyles/van-dyke.png', 'SHORT,MEDIUM,LONG'),
    ('GOATEE', 'Beard only on chin and mustache area, minimal maintenance', 'OVAL,SQUARE,ROUND', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/beardstyles/goatee.png', 'SHORT,MEDIUM,LONG'),
    ('ANCHOR_BEARD', 'Small thin anchor-shaped beard, distinctive and trendy', 'OVAL,SQUARE', 'NORMAL', 'FAIR,MEDIUM', '/images/beardstyles/anchor-beard.png', 'SHORT,MEDIUM,LONG'),
    ('DUCKTAIL_BEARD', 'Long tapered beard to a point, sophisticated look', 'OBLONG,OVAL', 'SILKY,NORMAL', 'FAIR,MEDIUM', '/images/beardstyles/ducktail-beard.png', 'SHORT,MEDIUM,LONG'),
    ('CHIN_STRAP', 'Thin beard following the jawline, clean and defined', 'OVAL,SQUARE', 'NORMAL', 'FAIR,MEDIUM', '/images/beardstyles/chin-strap.png', 'SHORT,MEDIUM,LONG'),
    ('HANDLEBAR_MUSTACHE', 'Thick curled mustache with upward twisted ends, vintage charm', 'OVAL,SQUARE,OBLONG', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/beardstyles/handlebar-mustache.png', 'SHORT,MEDIUM,LONG'),
    ('CIRCLE_BEARD', 'Rounded goatee connected to mustache forming a circle, clean look', 'OVAL,ROUND,SQUARE', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/beardstyles/circle-beard.png', 'SHORT,MEDIUM,LONG'),
    ('BALBO_BEARD', 'Floating mustache with chin beard and soul patch, no sideburns', 'OVAL,HEART,DIAMOND', 'NORMAL', 'FAIR,MEDIUM,DARK', '/images/beardstyles/balbo-beard.png', 'SHORT,MEDIUM,LONG'),
    ('BANDHOLZ_BEARD', 'Very long full natural beard grown freely, bold and untrimmed', 'OVAL,OBLONG,SQUARE', 'CURLY,NORMAL', 'FAIR,MEDIUM,DARK', '/images/beardstyles/bandholz-beard.png', 'SHORT,MEDIUM,LONG');
