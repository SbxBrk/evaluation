
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.9446919001315951,0.5848703451608906,-2.0,2.2250738585072014e-308,-1.7976931348623157e+308,9.88201807887372,559879.1033152428];
FuzzerInjectionPoint(2);
const v1 = [-0.0,-7.8887914648141315,1000000000000.0,2.2250738585072014e-308,-0.0,9.802921614747333,397238.00015684194,1000000000000.0];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    function f3(a4) {
FuzzerInjectionPoint(5);
        return v1 in v0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v1, "toString", { get: f2 });
FuzzerInjectionPoint(10);
function f6() {
FuzzerInjectionPoint(11);
    return f6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v7 = f6.constructor;
FuzzerInjectionPoint(14);
try { v7(v1); } catch (e) {}
FuzzerInjectionPoint(15);