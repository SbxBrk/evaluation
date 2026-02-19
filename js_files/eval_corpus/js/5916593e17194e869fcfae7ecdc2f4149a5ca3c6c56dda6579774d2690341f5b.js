
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function F5(a7) {

    if (!new.target) { throw 'must be called with new'; }

    const v8 = this?.constructor;

    v8.a = v8;

    try { new v8(10000); } catch (e) {}

    this.b = a7;

    this.a = a7;

    this.e = -4294967297n;

}

new F5();

new F5();

new F5();