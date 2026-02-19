
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    return { ..."12" };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f5()[1];
FuzzerInjectionPoint(8);
const v10 = /W5(a)\1/mugiy;
FuzzerInjectionPoint(9);
const v11 = f1.constructor;
FuzzerInjectionPoint(10);
try { v11(v10, 7); } catch (e) {}
FuzzerInjectionPoint(11);
class C13 {

    valueOf(a15, a16, a17) {
FuzzerInjectionPoint(13);
        Object.defineProperty(a15, 9, { get: f5, set: v9 });
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
const v18 = new C13();
FuzzerInjectionPoint(17);
try { v18.valueOf(v18); } catch (e) {}