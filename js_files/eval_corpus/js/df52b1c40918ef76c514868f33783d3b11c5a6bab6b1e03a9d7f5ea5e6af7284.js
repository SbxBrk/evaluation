
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = Array(Array);
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v2, 35, { configurable: true, get: f3 });
FuzzerInjectionPoint(8);
const v8 = {

    get f() {
FuzzerInjectionPoint(10);
        JSON.stringify(C0, v2);
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
        return C0;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v9 = { ...v8 };