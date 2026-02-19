
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    const v5 = {};
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        f2(a7, a4);
FuzzerInjectionPoint(8);
        ([-1,2009300205,4294967297,64,42223,7,128,4294967296]).includes(0.1448691127490499, 0.1448691127490499);
FuzzerInjectionPoint(9);
        return a4;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Object.defineProperty(v5, "set", { configurable: true, enumerable: true, value: f6 });
FuzzerInjectionPoint(12);
    const v13 = new Proxy(f6, v5);
FuzzerInjectionPoint(13);
    const v14 = `
FuzzerInjectionPoint(14);
        [F0];
FuzzerInjectionPoint(15);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
    `;
FuzzerInjectionPoint(17);
    try { JSON.parse(v14); } catch (e) {}
FuzzerInjectionPoint(18);
    v13[4] = v13;
FuzzerInjectionPoint(19);
    return f2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
try { f2(F0, F0); } catch (e) {}
FuzzerInjectionPoint(22);