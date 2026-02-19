
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [64,787381225,-9223372036854775808,4,1971011990,-9223372036854775807,-142835161,53713,1073741825,-2147483648];
FuzzerInjectionPoint(2);
const v1 = [268435439,-5,13357,34361,-4294967295,1823310696,1073741825,-3717,1579826038,268435440];
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    v0.length = -1;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v1.toString = f2;
FuzzerInjectionPoint(8);
function F5(a7) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    this.propertyIsEnumerable(v1);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
try { new F5(v1); } catch (e) {}
FuzzerInjectionPoint(13);