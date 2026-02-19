
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    eval("sign");
FuzzerInjectionPoint(4);
} catch(e8) {
FuzzerInjectionPoint(5);
    function f9(a10) {
FuzzerInjectionPoint(6);
        function F11(a13, a14, a15) {
FuzzerInjectionPoint(7);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
            const v16 = `
FuzzerInjectionPoint(9);
                /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
            `;
FuzzerInjectionPoint(11);
            function f18(a19, a20) {
FuzzerInjectionPoint(12);
                return v16;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            Int16Array[Symbol.toPrimitive] = f18;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        new F11(f9, v2, F11);
FuzzerInjectionPoint(17);
        return v2.length;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    e8[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(20);
    Date.parse(e8 += Int16Array);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);