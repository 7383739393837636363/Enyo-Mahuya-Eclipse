"use strict";

// Enyo Saan owner guard

const fs = require("fs");
const path = require("path");
const brand = require("./brand");

const EXPECTED_NAME = "Inno Alt_Mahuya Eclipse";
const EXPECTED_LINE = "ENYO SAAN MADE BY Inno Alt_Mahuya Eclipse";

function readJson(root, name) {
    try {
        return JSON.parse(fs.readFileSync(path.join(root, name), "utf8"));
    } catch (_) {
        return null;
    }
}

function checkLicense(rootDir) {
    const root = rootDir || path.join(__dirname, "..");
    const missing = [];
    const add = (v) => {
        if (!missing.includes(v)) missing.push(v);
    };

    const config = readJson(root, "config.json");
    if (!config || ![config.owner, config.author, config.botName].join(" ").includes(EXPECTED_NAME)) {
        add("config.json");
    }

    const pkg = readJson(root, "package.json");
    if (!pkg || ![pkg.author, pkg.description].join(" ").includes(EXPECTED_NAME)) {
        add("package.json");
    }

    const version = readJson(root, "version.json");
    if (!version || !JSON.stringify(version).includes(EXPECTED_LINE)) {
        add("version.json");
    }

    if (brand.OWNER_NAME !== EXPECTED_NAME || brand.OWNER_LINE !== EXPECTED_LINE) {
        add("knight/brand.js");
    }

    return { ok: missing.length === 0, missing };
}

function assertKnightBotLicense(rootDir) {
    const result = checkLicense(rootDir);

    if (!result.ok) {
        console.error("[ENYO SAAN] Owner credit missing in: " + result.missing.join(", ") + ". Expected: " + EXPECTED_LINE);
        process.exit(4);
    }

    return result;
}

module.exports = {
    checkLicense,
    assertKnightBotLicense,
    EXPECTED_NAME,
    EXPECTED_LINE
};