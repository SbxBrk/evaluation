
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("63515").constructor;
FuzzerInjectionPoint(2);
const v2 = v1.fromCodePoint("63515");
FuzzerInjectionPoint(3);
const v3 = v2.blink("63515", v2, "63515", v1, v1);
FuzzerInjectionPoint(4);
const v4 = [-1.7976931348623157e+308,-2.0];
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v4.toString = f5;
FuzzerInjectionPoint(9);
v4.localeMatcher = v4;
FuzzerInjectionPoint(10);
try { ("toString").localeCompare("8", "toString", v4); } catch (e) {}
FuzzerInjectionPoint(11);