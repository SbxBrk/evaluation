
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    function f7(a8) {
FuzzerInjectionPoint(7);
        f3(a8, a5);
FuzzerInjectionPoint(8);
        return f3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    Object.defineProperty(v6, "set", { configurable: true, enumerable: true, value: f7 });
FuzzerInjectionPoint(11);
    const v11 = new Proxy(f7, v6);
FuzzerInjectionPoint(12);
    const v12 = `
FuzzerInjectionPoint(13);
        [f0];
FuzzerInjectionPoint(14);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
    `;
FuzzerInjectionPoint(16);
    try { JSON.parse(v12); } catch (e) {}
FuzzerInjectionPoint(17);
    v11[4] = v11;
FuzzerInjectionPoint(18);
    return a5;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
try { f3(f3, f0); } catch (e) {}
FuzzerInjectionPoint(21);