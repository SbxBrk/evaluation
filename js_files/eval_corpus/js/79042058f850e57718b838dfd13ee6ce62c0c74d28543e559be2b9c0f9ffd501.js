
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(4);
    const v7 = {};
FuzzerInjectionPoint(5);
    function f8(a9) {
FuzzerInjectionPoint(6);
        return f3(v6);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(v7, "set", { configurable: true, enumerable: true, value: f8 });
FuzzerInjectionPoint(9);
    const v12 = new Proxy(v6, v7);
FuzzerInjectionPoint(10);
    JSON.parse(JSON.stringify({ h: v2, e: v6 }, v7, 6));
FuzzerInjectionPoint(11);
    v12[4] = v12;
FuzzerInjectionPoint(12);
    return JSON;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { f3(); } catch (e) {}
FuzzerInjectionPoint(15);