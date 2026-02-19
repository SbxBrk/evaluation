
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = [-536870912,-4294967296,2,5];
FuzzerInjectionPoint(4);
    const v8 = {};
FuzzerInjectionPoint(5);
    function f9(a10) {
FuzzerInjectionPoint(6);
        return f4(1000, -10);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(v8, "set", { configurable: true, enumerable: true, value: f9 });
FuzzerInjectionPoint(9);
    const v13 = new Proxy(v7, v8);
FuzzerInjectionPoint(10);
    const v14 = `
FuzzerInjectionPoint(11);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(12);
    `;
FuzzerInjectionPoint(13);
    const v18 = JSON.stringify({ h: v1, type: v14 });
FuzzerInjectionPoint(14);
    JSON.parse(v18);
FuzzerInjectionPoint(15);
    v13[4] = v13;
FuzzerInjectionPoint(16);
    return v18;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
try { f4(); } catch (e) {}
FuzzerInjectionPoint(19);