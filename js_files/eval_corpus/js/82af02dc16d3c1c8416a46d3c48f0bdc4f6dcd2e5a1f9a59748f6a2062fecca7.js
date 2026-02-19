
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        const v5 = new Proxy(this, {});
FuzzerInjectionPoint(4);
        return v5;
FuzzerInjectionPoint(5);
    }

    m(a7) {
FuzzerInjectionPoint(7);
        this.length = this;
FuzzerInjectionPoint(8);
        function f8(a9, a10) {
FuzzerInjectionPoint(9);
            return a9;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v13 = ["function",this];
FuzzerInjectionPoint(12);
        Worker(f8, { arguments: v13, type: "function" });
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
const v16 = new C0();
FuzzerInjectionPoint(16);
try { v16.m(C0, v16); } catch (e) {}