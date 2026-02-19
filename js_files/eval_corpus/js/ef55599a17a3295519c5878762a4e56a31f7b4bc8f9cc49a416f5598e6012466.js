
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(3);
    const v6 = {};
FuzzerInjectionPoint(4);
    function f7(a8) {
FuzzerInjectionPoint(5);
        f2(1000, -2019327355);
FuzzerInjectionPoint(6);
        return -2019327355;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(v6, "set", { configurable: true, enumerable: true, value: f7 });
FuzzerInjectionPoint(9);
    const v11 = new Proxy(v5, v6);
FuzzerInjectionPoint(10);
    const v13 = `
FuzzerInjectionPoint(11);
        [1877943126n];
FuzzerInjectionPoint(12);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
    `;
FuzzerInjectionPoint(14);
    try { JSON.parse(v13); } catch (e) {}
FuzzerInjectionPoint(15);
    v11[4] = v11;
FuzzerInjectionPoint(16);
    return 1000;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
try { f2(1000, f2); } catch (e) {}
FuzzerInjectionPoint(19);