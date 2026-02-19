
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = ("undefined").constructor;
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            f1();
FuzzerInjectionPoint(6);
        } catch(e7) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        let v9 = 12;
FuzzerInjectionPoint(9);
        ++v9;
FuzzerInjectionPoint(10);
        Math.atan2(46900);
FuzzerInjectionPoint(11);
        return v9;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    function f13(a14) {
FuzzerInjectionPoint(14);
        return a14;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    Object.defineProperty(v4, "numeric", { configurable: true, get: f5, set: f13 });
FuzzerInjectionPoint(17);
    return v4.fromCharCode("undefined", f1, a3, a3, a3).localeCompare(f1, v4, v4);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1("undefined", "undefined");
FuzzerInjectionPoint(20);