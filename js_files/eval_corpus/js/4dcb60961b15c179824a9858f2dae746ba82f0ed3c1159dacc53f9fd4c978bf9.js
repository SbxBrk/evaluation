
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
const v3 = new Uint8Array();
FuzzerInjectionPoint(3);
const v5 = new Int32Array(v3, Int32Array, Uint8ClampedArray);
FuzzerInjectionPoint(4);
new WeakMap(v1);
FuzzerInjectionPoint(5);
const v8 = `
FuzzerInjectionPoint(6);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(7);
    function f10() {
FuzzerInjectionPoint(8);
        parseInt("0");
FuzzerInjectionPoint(9);
        return f10;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const t10 = f10();
FuzzerInjectionPoint(12);
    if (t10()) {
FuzzerInjectionPoint(13);
        const v16 = %WasmArray();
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
    const v20 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
    function f21(a22, a23) {
FuzzerInjectionPoint(21);
        return v5;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    v20.toString = f21;
FuzzerInjectionPoint(24);
`;
FuzzerInjectionPoint(25);
JSON.stringify({ ...v8 });
FuzzerInjectionPoint(26);