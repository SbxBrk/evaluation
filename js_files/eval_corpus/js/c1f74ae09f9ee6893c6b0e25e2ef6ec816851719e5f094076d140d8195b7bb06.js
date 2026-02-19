
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /ja??/usgi;
FuzzerInjectionPoint(2);
const v2 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v6 = new Proxy(v1, {});
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v2, "constructor", { configurable: true, value: f3 });
FuzzerInjectionPoint(8);
class C8 extends v2.constructor {

    1000;

    h = 492311004;

}
FuzzerInjectionPoint(12);
new C8();