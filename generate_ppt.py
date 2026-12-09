import os
import sys
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

def create_deck():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    # Clean Enterprise Light Palette (Slate & Crisp White)
    BG_COLOR = RGBColor(248, 250, 252)     # #F8FAFC
    CARD_BG = RGBColor(255, 255, 255)      # #FFFFFF
    CARD_BORDER = RGBColor(226, 232, 240)  # #E2E8F0
    TEXT_MAIN = RGBColor(15, 23, 42)       # #0F172A
    TEXT_DIM = RGBColor(100, 116, 139)     # #64748B
    BLUE_ACCENT = RGBColor(37, 99, 235)    # #2563EB
    EMERALD = RGBColor(5, 150, 105)        # #059669

    logo_path = os.path.abspath("public/logo.png")

    def apply_background(slide):
        bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, prs.slide_width, prs.slide_height)
        bg.fill.solid()
        bg.fill.fore_color.rgb = BG_COLOR
        bg.line.fill.background()
        return bg

    def add_header(slide, title_text, category_text="TECHNICAL ARCHITECTURE"):
        cat_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(8), Inches(0.4))
        tf_cat = cat_box.text_frame
        p_cat = tf_cat.paragraphs[0]
        p_cat.text = category_text.upper()
        p_cat.font.size = Pt(11)
        p_cat.font.bold = True
        p_cat.font.color.rgb = BLUE_ACCENT

        t_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.7), Inches(10), Inches(0.8))
        tf_t = t_box.text_frame
        p_t = tf_t.paragraphs[0]
        p_t.text = title_text
        p_t.font.size = Pt(24)
        p_t.font.bold = True
        p_t.font.color.rgb = TEXT_MAIN

        if os.path.exists(logo_path):
            slide.shapes.add_picture(logo_path, Inches(12.0), Inches(0.4), Inches(0.65), Inches(0.65))

    def add_card(slide, left, top, width, height, bg_color=CARD_BG, border_color=CARD_BORDER):
        card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
        card.fill.solid()
        card.fill.fore_color.rgb = bg_color
        card.line.color.rgb = border_color
        card.line.width = Pt(1.0)
        return card

    # SLIDE 1: COVER
    s1 = prs.slides.add_slide(blank_layout)
    apply_background(s1)

    line = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.0), Inches(0.6), Inches(0.08))
    line.fill.solid()
    line.fill.fore_color.rgb = BLUE_ACCENT
    line.line.fill.background()

    tb = s1.shapes.add_textbox(Inches(0.8), Inches(1.3), Inches(11.5), Inches(2.2))
    tf = tb.text_frame
    tf.word_wrap = True
    p1 = tf.paragraphs[0]
    p1.text = "ZYANIX Outreach Engine"
    p1.font.size = Pt(40)
    p1.font.bold = True
    p1.font.color.rgb = TEXT_MAIN

    p2 = tf.add_paragraph()
    p2.text = "Autonomous B2B Client Discovery, Contact Extraction, and Cold Email Pipeline"
    p2.font.size = Pt(18)
    p2.font.color.rgb = TEXT_DIM
    p2.space_before = Pt(8)

    pillars = [
        ("Discovery Engine", "Queries Google Search API across defined territories & industries with local CSV backup.", BLUE_ACCENT),
        ("Public Scraping", "Extracts verified emails, telephones, and executive titles across /contact and /about routes.", TEXT_MAIN),
        ("Transactional Dispatch", "Groq LPU accelerated drafting evaluated on sales heuristics, sent via authenticated SMTP.", EMERALD),
    ]
    for i, (p_title, p_desc, col) in enumerate(pillars):
        c_left = Inches(0.8 + i * 3.9)
        c_top = Inches(4.2)
        add_card(s1, c_left, c_top, Inches(3.7), Inches(2.3))

        tb_c = s1.shapes.add_textbox(c_left + Inches(0.25), c_top + Inches(0.25), Inches(3.2), Inches(1.8))
        tfc = tb_c.text_frame
        tfc.word_wrap = True
        pt = tfc.paragraphs[0]
        pt.text = p_title
        pt.font.size = Pt(15)
        pt.font.bold = True
        pt.font.color.rgb = col

        pd = tfc.add_paragraph()
        pd.text = p_desc
        pd.font.size = Pt(11)
        pd.font.color.rgb = TEXT_DIM
        pd.space_before = Pt(6)

    # SLIDE 2: PROBLEM
    s2 = prs.slides.add_slide(blank_layout)
    apply_background(s2)
    add_header(s2, "Operational Bottlenecks in Modern B2B Prospecting", "THE PROBLEM")

    problems = [
        ("Time-Intensive Manual Discovery", "Sales representatives allocate over 60% of working hours manually researching company domains, verifying telephone extensions, and guessing founder email formats."),
        ("Generic Cold Outreach Fatigue", "Mass blasts with generic templates trigger spam filters and result in sub-2% response rates due to lack of verified domain-specific context."),
        ("Prohibitive Data Monopolies", "Legacy enterprise database solutions require expensive annual commitments per seat, pricing out growing technical consultancies and agencies."),
    ]
    for i, (title, desc) in enumerate(problems):
        c_left = Inches(0.8 + i * 3.9)
        c_top = Inches(1.8)
        add_card(s2, c_left, c_top, Inches(3.7), Inches(4.8))

        tb_p = s2.shapes.add_textbox(c_left + Inches(0.3), c_top + Inches(0.3), Inches(3.1), Inches(4.2))
        tf_p = tb_p.text_frame
        tf_p.word_wrap = True
        p_num = tf_p.paragraphs[0]
        p_num.text = f"0{i+1}"
        p_num.font.size = Pt(24)
        p_num.font.bold = True
        p_num.font.color.rgb = BLUE_ACCENT

        pt = tf_p.add_paragraph()
        pt.text = title
        pt.font.size = Pt(15)
        pt.font.bold = True
        pt.font.color.rgb = TEXT_MAIN
        pt.space_before = Pt(6)

        pd = tf_p.add_paragraph()
        pd.text = desc
        pd.font.size = Pt(12)
        pd.font.color.rgb = TEXT_DIM
        pd.space_before = Pt(10)

    # SLIDE 3: 3 STAGES
    s3 = prs.slides.add_slide(blank_layout)
    apply_background(s3)
    add_header(s3, "Three-Stage Autonomous Acquisition Pipeline", "THE SYSTEM")

    stages = [
        ("Stage 1: Discovery", [
            "Filters geography (India, US, UK, Global)",
            "Industry verticals & keyword modifiers",
            "Google Custom Search API ingestion",
            "Automatic local CSV dataset persistence",
        ]),
        ("Stage 2: Extraction", [
            "Cheerio & Axios headless crawling",
            "Scrapes /contact, /about, and /team pages",
            "International phone & corporate email regex",
            "Noise filter removes asset & sentry addresses",
        ]),
        ("Stage 3: Dispatch", [
            "Multi-model drafting (Groq & Gemini)",
            "Automated copy evaluation on sales criteria",
            "Plain-text to corporate HTML conversion",
            "Resend authenticated transactional delivery",
        ]),
    ]
    for i, (title, bullets) in enumerate(stages):
        c_left = Inches(0.8 + i * 3.9)
        c_top = Inches(1.8)
        add_card(s3, c_left, c_top, Inches(3.7), Inches(4.8))

        tb_s = s3.shapes.add_textbox(c_left + Inches(0.3), c_top + Inches(0.3), Inches(3.1), Inches(4.2))
        tf_s = tb_s.text_frame
        tf_s.word_wrap = True
        pt = tf_s.paragraphs[0]
        pt.text = title
        pt.font.size = Pt(16)
        pt.font.bold = True
        pt.font.color.rgb = TEXT_MAIN

        for b in bullets:
            pb = tf_s.add_paragraph()
            pb.text = f"[+] {b}"
            pb.font.size = Pt(11)
            pb.font.color.rgb = TEXT_DIM
            pb.space_before = Pt(8)

    # SLIDE 4: CLIENT ONBOARDING
    s4 = prs.slides.add_slide(blank_layout)
    apply_background(s4)
    add_header(s4, "Turnkey Deployment Model & Data Sovereignty", "COMMERCIAL ARCHITECTURE")

    add_card(s4, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    tb_l = s4.shapes.add_textbox(Inches(1.1), Inches(2.0), Inches(5.0), Inches(4.4))
    tf_l = tb_l.text_frame
    tf_l.word_wrap = True
    pl = tf_l.paragraphs[0]
    pl.text = "Bring Your Own Key (BYOK) Setup"
    pl.font.size = Pt(17)
    pl.font.bold = True
    pl.font.color.rgb = BLUE_ACCENT

    points_l = [
        ("Private Self-Hosted Instance:", "Deploys directly in customer-owned cloud or local servers."),
        ("Zero Central Lead Collection:", "ZYANIX maintains no remote database of customer prospects."),
        ("Direct Provider Handshake:", "API keys talk directly to Groq, Google, and Resend over TLS."),
        ("Local Data Ownership:", "Exported CSV records and campaign logs remain exclusively local."),
    ]
    for head, body in points_l:
        ph = tf_l.add_paragraph()
        ph.text = head
        ph.font.size = Pt(12)
        ph.font.bold = True
        ph.font.color.rgb = TEXT_MAIN
        ph.space_before = Pt(8)
        pb = tf_l.add_paragraph()
        pb.text = body
        pb.font.size = Pt(11)
        pb.font.color.rgb = TEXT_DIM

    add_card(s4, Inches(6.8), Inches(1.8), Inches(5.7), Inches(4.8))
    tb_r = s4.shapes.add_textbox(Inches(7.1), Inches(2.0), Inches(5.1), Inches(4.4))
    tf_r = tb_r.text_frame
    tf_r.word_wrap = True
    pr = tf_r.paragraphs[0]
    pr.text = "Daily User Workflow"
    pr.font.size = Pt(17)
    pr.font.bold = True
    pr.font.color.rgb = TEXT_MAIN

    steps_r = [
        ("1. Set Targets:", "Select territory, pick industry verticals, and define batch volume."),
        ("2. Execute Search:", "The crawler queries public indexes and populates verified records."),
        ("3. Review Copy:", "Review model-generated pitches, edit custom notes if needed."),
        ("4. Dispatch Queue:", "Single-click transactional delivery with live progress tracking."),
    ]
    for head, body in steps_r:
        ph = tf_r.add_paragraph()
        ph.text = head
        ph.font.size = Pt(12)
        ph.font.bold = True
        ph.font.color.rgb = BLUE_ACCENT
        ph.space_before = Pt(8)
        pb = tf_r.add_paragraph()
        pb.text = body
        pb.font.size = Pt(11)
        pb.font.color.rgb = TEXT_DIM

    # SLIDE 5: COMPLIANCE
    s5 = prs.slides.add_slide(blank_layout)
    apply_background(s5)
    add_header(s5, "Regulatory Compliance & Inbox Placement", "GOVERNANCE")

    add_card(s5, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    tb_c1 = s5.shapes.add_textbox(Inches(1.1), Inches(2.0), Inches(5.0), Inches(4.4))
    tfc1 = tb_c1.text_frame
    tfc1.word_wrap = True
    p = tfc1.paragraphs[0]
    p.text = "CAN-SPAM & Electronic Mail Standards"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = TEXT_MAIN

    c_items = [
        ("Transparent Identity:", "Accurate sender headers identifying the originating enterprise."),
        ("Non-Deceptive Subjects:", "Direct, professional subject lines reflecting legitimate business context."),
        ("Embedded Opt-Out Notice:", "Mandatory unsubscribe note in every message footer."),
        ("Suppression Management:", "Immediate suppression of contacts who decline communications."),
    ]
    for head, body in c_items:
        ph = tfc1.add_paragraph()
        ph.text = head
        ph.font.size = Pt(12)
        ph.font.bold = True
        ph.font.color.rgb = BLUE_ACCENT
        ph.space_before = Pt(8)
        pb = tfc1.add_paragraph()
        pb.text = body
        pb.font.size = Pt(11)
        pb.font.color.rgb = TEXT_DIM

    add_card(s5, Inches(6.8), Inches(1.8), Inches(5.7), Inches(4.8))
    tb_c2 = s5.shapes.add_textbox(Inches(7.1), Inches(2.0), Inches(5.1), Inches(4.4))
    tfc2 = tb_c2.text_frame
    tfc2.word_wrap = True
    p = tfc2.paragraphs[0]
    p.text = "Copywriting & Deliverability Rules"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = TEXT_MAIN

    d_items = [
        ("No Generic Openers:", "Prohibits cliches like 'Hope this email finds you well'."),
        ("Observation-Led Hook:", "First sentence references target's actual business domain."),
        ("Conciseness Cap:", "Limited to three short paragraphs to maximize executive read rate."),
        ("Clean HTML Output:", "Simple, high-deliverability table layout without spam-triggering scripts."),
    ]
    for head, body in d_items:
        ph = tfc2.add_paragraph()
        ph.text = head
        ph.font.size = Pt(12)
        ph.font.bold = True
        ph.font.color.rgb = BLUE_ACCENT
        ph.space_before = Pt(8)
        pb = tfc2.add_paragraph()
        pb.text = body
        pb.font.size = Pt(11)
        pb.font.color.rgb = TEXT_DIM

    # SLIDE 6: CONCLUSION
    s6 = prs.slides.add_slide(blank_layout)
    apply_background(s6)
    add_header(s6, "Summary & Production Readiness", "CONCLUSION")

    conclusions = [
        ("Autonomous Operations", "Replaces manual web hunting and manual drafting with a cohesive pipeline.", BLUE_ACCENT),
        ("Hardware-Accelerated", "Groq LPU integration ensures sub-second drafting during large volume batches.", TEXT_MAIN),
        ("Commercial Viability", "Self-contained architecture ready for deployment across client businesses.", EMERALD),
    ]
    for i, (title, desc, col) in enumerate(conclusions):
        c_left = Inches(0.8 + i * 3.9)
        c_top = Inches(2.2)
        add_card(s6, c_left, c_top, Inches(3.7), Inches(3.0))

        tb_k = s6.shapes.add_textbox(c_left + Inches(0.25), c_top + Inches(0.25), Inches(3.2), Inches(2.5))
        tfk = tb_k.text_frame
        tfk.word_wrap = True
        pt = tfk.paragraphs[0]
        pt.text = title
        pt.font.size = Pt(16)
        pt.font.bold = True
        pt.font.color.rgb = col

        pd = tfk.add_paragraph()
        pd.text = desc
        pd.font.size = Pt(12)
        pd.font.color.rgb = TEXT_DIM
        pd.space_before = Pt(8)

    tb_foot = s6.shapes.add_textbox(Inches(0.8), Inches(6.0), Inches(11.5), Inches(0.5))
    pf = tb_foot.text_frame.paragraphs[0]
    pf.text = "ZYANIX Technology Solutions | support@zyanix.shop | https://zyanix.shop"
    pf.font.size = Pt(12)
    pf.font.color.rgb = TEXT_DIM

    out_file = os.path.join("d:/PROJECTS/Email_Market", "Hackathon_ZYANIX_AI_Outreach.pptx")
    prs.save(out_file)
    print(f"Clean light theme presentation saved to: {out_file}")

if __name__ == "__main__":
    create_deck()
