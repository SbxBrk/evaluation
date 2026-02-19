
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v7 = `
FuzzerInjectionPoint(6);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(7);
    function f9() {
FuzzerInjectionPoint(8);
        parseInt("0");
FuzzerInjectionPoint(9);
        return f9;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const t10 = f9();
FuzzerInjectionPoint(12);
    if (!t10()) {
FuzzerInjectionPoint(13);
        const v15 = %WasmArray();
FuzzerInjectionPoint(14);
    } else {
FuzzerInjectionPoint(15);
        [536870889,47650,536870887,9223372036854775807,257,-2147483649,129];
FuzzerInjectionPoint(16);
        [1780937505,536870888,19057,-11,1190382670,-536870912,9007199254740992,-1,1073741823];
FuzzerInjectionPoint(17);
        [-65535,-7609,-40400,-12125];
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v19 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
    function f20(a21, a22) {
FuzzerInjectionPoint(21);
        return a22;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    v19.toString = f20;
FuzzerInjectionPoint(24);
`;
FuzzerInjectionPoint(25);
JSON.stringify({ ...v7 });