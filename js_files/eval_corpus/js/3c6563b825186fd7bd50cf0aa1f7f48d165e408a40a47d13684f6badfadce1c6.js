
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return -403294.31470661284;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v13 = ("undefined").constructor.fromCharCode(1, 4294967296, F4, a9);
FuzzerInjectionPoint(7);
    const v15 = new Int16Array();
FuzzerInjectionPoint(8);
    function f16() {
FuzzerInjectionPoint(9);
        return v13;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f2.toString = f16;
FuzzerInjectionPoint(12);
    JSON.parse(JSON.stringify({ [f2]: v15 }));
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v21 = new F4(4294967296, 536870912, F4, -403294.31470661284);
FuzzerInjectionPoint(15);
const t14 = v21.constructor;
FuzzerInjectionPoint(16);
new t14(v21, 536870912, 4294967296, -403294.31470661284);
FuzzerInjectionPoint(17);