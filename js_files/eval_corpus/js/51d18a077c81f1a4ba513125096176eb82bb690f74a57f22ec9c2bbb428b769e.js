
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /([\ca])/md;
FuzzerInjectionPoint(2);
this.encodeURIComponent(-65535);
FuzzerInjectionPoint(3);
const v4 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    Math.sinh(52004);
FuzzerInjectionPoint(6);
    0.9023150203905781 | v1;
FuzzerInjectionPoint(7);
    return Math.clz32(52004);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v4.toString = f5;
FuzzerInjectionPoint(10);
function F12(a14, a15) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    const v16 = this.constructor;
FuzzerInjectionPoint(13);
    let v17;
FuzzerInjectionPoint(14);
    try { v17 = new v16(a15, a15); } catch (e) {}
FuzzerInjectionPoint(15);
    a14.toString(a14, v17, -65535, v17);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F12(v4, v4);
FuzzerInjectionPoint(18);