import path from "path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import CopyWebpackPlugin from "copy-webpack-plugin";
import dotenv from "dotenv";
import webpack from "webpack";

dotenv.config();

const envKeys = Object.keys(process.env)
    .filter((key) => key.startsWith("FT_REACT_PUBLIC_"))
    .reduce((env, key) => {
        env[`process.env.${key}`] = JSON.stringify(process.env[key]);
        return env;
    }, {});

// Each page gets its own HTML file, so GitHub Pages serves e.g. /offer (from offer.html) with status 200
const pages = [
    {
        file: "index.html",
        url: "https://pejpero.com/",
        title: "PejperO - Mikołaj Polecki",
        ogTitle: "Mikołaj Polecki – IAM Developer",
        description:
            "Portfolio of Mikołaj Polecki, an IAM Developer working with SailPoint. I also build backends, web and mobile apps, and teach programming.",
    },
    {
        file: "portfolio.html",
        url: "https://pejpero.com/portfolio",
        title: "Portfolio | PejperO - Mikołaj Polecki",
        ogTitle: "Portfolio | Mikołaj Polecki – IAM Developer",
        description:
            "Selected projects by Mikołaj Polecki: web and mobile apps, games, APIs, machine learning and a website for an architecture studio.",
    },
    {
        file: "offer.html",
        url: "https://pejpero.com/offer",
        title: "Offer | PejperO - Mikołaj Polecki",
        ogTitle: "Offer | Mikołaj Polecki – IAM Developer",
        description:
            "What I can do for you: IAM and SailPoint, backend and APIs, web and mobile apps, automation, and fixing existing projects.",
    },
    {
        file: "contact.html",
        url: "https://pejpero.com/contact",
        title: "Contact | PejperO - Mikołaj Polecki",
        ogTitle: "Contact | Mikołaj Polecki – IAM Developer",
        description:
            "Get in touch with Mikołaj Polecki, IAM Developer and programmer: LinkedIn, Facebook, GitHub or email.",
    },
];

export default {
    mode: "development",
    entry: "./react/index.ts",

    output: {
        filename: "bundle.js",
        path: path.resolve(path.dirname(new URL(import.meta.url).pathname), "dist"),
        publicPath: "/",
    },
    resolve: {
        alias: {
            react: path.resolve(path.dirname(new URL(import.meta.url).pathname), "react"),
        },
        extensions: [".ts", ".tsx", ".js"],
        modules: [path.resolve(path.dirname(new URL(import.meta.url).pathname), "react/types"), "node_modules"], // Add custom types directory
    },

    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: "ts-loader",
                exclude: /node_modules/,
            },
            {
                test: /\.css$/i,
                use: [`style-loader`, "css-loader", "postcss-loader"],
            },
        ],
    },
    plugins: [
        ...pages.map(
            (page) =>
                new HtmlWebpackPlugin({
                    template: "./public/index.html",
                    favicon: "./public/favicon.ico",
                    filename: page.file,
                    page,
                })
        ),
        new CopyWebpackPlugin({
            patterns: [{ from: "public", to: "public", globOptions: { ignore: ["**/.DS_Store"] } }],
        }),
        new webpack.DefinePlugin(envKeys),
    ],
    devServer: {
        static: {
            directory: path.join(path.dirname(new URL(import.meta.url).pathname), "dist"),
        },
        hot: true,
        liveReload: true,
        historyApiFallback: true,
        port: 3000,
    },
};
