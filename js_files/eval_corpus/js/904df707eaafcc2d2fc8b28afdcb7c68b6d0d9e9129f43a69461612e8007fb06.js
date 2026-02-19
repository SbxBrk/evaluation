
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [127,42618,128,-390517117,-1223451699,-1575467071,-2147483648,175938107,-65537];
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        this.console.trace();
FuzzerInjectionPoint(5);
        return a7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6("uy");
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(11);
v2 - -6.7997812626125125;
FuzzerInjectionPoint(12);