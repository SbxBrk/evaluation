
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function F2(a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v6 = this.constructor;
FuzzerInjectionPoint(5);
    let v7;
FuzzerInjectionPoint(6);
    try { v7 = new v6(this, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(7);
    a5.e = v7;
FuzzerInjectionPoint(8);
    this.g = a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = new F2(v1, v1);
FuzzerInjectionPoint(11);
const v9 = new F2(v8, v1);
FuzzerInjectionPoint(12);
new F2(v9, v1);
FuzzerInjectionPoint(13);
const v14 = {

    get f() {
FuzzerInjectionPoint(15);
        try { JSON.stringify(v8); } catch (e) {}
FuzzerInjectionPoint(16);
        return v9;
FuzzerInjectionPoint(17);
    },

};
FuzzerInjectionPoint(19);
const v15 = { ...v14 };