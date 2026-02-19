
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /X*/dgiy;

let v3;

try { v3 = ("268435440").replace(v1, Uint16Array); } catch (e) {}

const v5 = [v3];

v5[2] = 9007199254740992n;

const v6 = `

    /\u{12345}\u{23456}/dvi;

`;

const v11 = {

    [v6]: v5,

    get f() {

        try { JSON.stringify(this); } catch (e) {}

        return this;

    },

};

const v12 = { ...v11 };