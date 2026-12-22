import React, { useNavigate } from "react";
import { HOMEPAGE_BRANCH } from "../../config";
import "./styles.css";
import { useLang } from "../../hooks/useLang";

// One array element, split after ":" and "|" and before "(", so on narrow screens these parts wrap as a whole
const item = (text: string, comma = ",") => {
    const parts = `"${text}"`.replace(/([:|]) | (?=\()/g, "$1\n").split("\n");

    return (
        <span className="code-item">
            {parts.map((part, i) => (
                <span>
                    {i > 0 ? " " : ""}
                    <span className={i > 0 ? "code-part" : ""}>
                        <span className="string">{part}</span>
                        {i === parts.length - 1 ? comma : ""}
                    </span>
                </span>
            ))}
        </span>
    );
};

export const CodeSection = () => {
    const { translate } = useLang();
    const navigate = useNavigate();

    // Same as in the menu: no page reload, so the chosen language stays
    const openContact = (e: MouseEvent) => {
        e.preventDefault();
        const href = HOMEPAGE_BRANCH + "/contact";
        if (href !== window.location.pathname) navigate(href);
        window.scroll({ top: 0, behavior: "smooth" });
    };

    return (
        <div id="about" className="code relative z-10">
            <p className="code-line code-l0">
                <span className="keyword">class</span>{" "}
                <span className="class-name">MikolajPolecki</span> {"{"}
            </p>
            <p className="code-line code-l1 code-comment">
                // <span>{translate("about-text")}</span>
            </p>
            <p className="code-line code-l1">
                <span className="function">constructor</span>() {"{"}
            </p>
            <p className="code-line code-l2">
                <span className="property">{translate("this-name")}</span> ={" "}
                <span className="code-part">
                    <span className="string">"Mikołaj Polecki"</span>;
                </span>
            </p>
            <p className="code-line code-l2">
                <span className="property">{translate("this-specialization")}</span> ={" "}
                <span className="code-part">
                    <span className="string">"IAM Developer"</span>;
                </span>
            </p>
            <p className="code-line code-l1">{"}"}</p>
            <p className="code-line code-l1">
                <span className="function">{translate("languages")}</span>
                () {"{"}
            </p>
            <p className="code-line code-l2">
                <span className="return">return</span> [
            </p>
            <p className="code-line code-l3 code-row">
                {item("Java")}
                {item("Python")}
                {item("Kotlin")}
                {item("C++")}
                {item("C#")}
                {item("JavaScript")}
                {item("SQL")}
                {item("HTML / CSS", "")}
            </p>
            <p className="code-line code-l2">];</p>
            <p className="code-line code-l1">{"}"}</p>
            <p className="code-line code-l1">
                <span className="function">{translate("skills")}</span>
                () {"{"}
            </p>
            <p className="code-line code-l2">
                <span className="return">return</span> [
            </p>
            <p className="code-line code-l3 code-row code-split">
                {item(translate("skill1"))}
                {item(translate("skill2"))}
            </p>
            <p className="code-line code-l3 code-row code-split">
                {item(translate("skill3"))}
                {item(translate("skill4"))}
                {item(translate("skill5"))}
            </p>
            <p className="code-line code-l3 code-row code-split">
                {item(translate("skill6"))}
                {item(translate("skill7"))}
                {item(translate("skill8"))}
            </p>
            <p className="code-line code-l3 code-row code-split">
                {item(translate("skill9"))}
                {item(translate("skill10"))}
                {item(translate("skill11"))}
                {item(translate("skill12"))}
            </p>
            <p className="code-line code-l3 code-row code-split">
                {item(translate("skill13"))}
                {item(translate("skill14"))}
                {item(translate("skill15"))}
            </p>
            <p className="code-line code-l2">];</p>
            <p className="code-line code-l1">{"}"}</p>
            <p className="code-line code-l1">
                <span className="function">{translate("experience")}</span>
                () {"{"}
            </p>
            <p className="code-line code-l2">
                <span className="return">return</span> [
            </p>
            <p className="code-line code-l3">
                {item(translate("exp1"))}
            </p>
            <p className="code-line code-l3">
                {item(translate("exp2"))}
            </p>
            <p className="code-line code-l3">
                {item(translate("exp5"))}
            </p>
            <p className="code-line code-l3">
                {item(translate("exp3"))}
            </p>
            <p className="code-line code-l3">
                {item(translate("exp4"))}
            </p>
            <p className="code-line code-l2">];</p>
            <p className="code-line code-l1">{"}"}</p>
            <p className="code-line code-l1">
                <span className="function">{translate("education")}</span>
                () {"{"}
            </p>
            <p className="code-line code-l2">
                <span className="return">return</span> [
            </p>
            <p className="code-line code-l3">
                {item(translate("edu-text"))}
            </p>
            <p className="code-line code-l3">
                {item(translate("degree"), "")}
            </p>
            <p className="code-line code-l2">];</p>
            <p className="code-line code-l1">{"}"}</p>
            <p className="code-line code-l0">{"}"}</p>
            <p className="code-line code-l0">&nbsp;</p>
            <p className="code-line code-l0">
                <span className="keyword">new</span>{" "}
                <span className="class-name">MikolajPolecki</span>().
                <a href={HOMEPAGE_BRANCH + "/contact"} onClick={openContact} className="function underline">
                    {translate("contact-method")}
                </a>
                ();
            </p>
        </div>
    );
};
