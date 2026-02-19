
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /([\ca])/md;
FuzzerInjectionPoint(2);
const v1 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v5 = Math.sinh(52004);
FuzzerInjectionPoint(5);
    v5 | v0;
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v1.toString = f2;
FuzzerInjectionPoint(9);
function F7(a9, a10) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    const v11 = this.constructor;
FuzzerInjectionPoint(12);
    let v12;
FuzzerInjectionPoint(13);
    try { v12 = new v11(a10, a10); } catch (e) {}
FuzzerInjectionPoint(14);
    a9.toString(v1, v12);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F7(v1, v1);
FuzzerInjectionPoint(17);