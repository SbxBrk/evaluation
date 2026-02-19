
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5.0];
FuzzerInjectionPoint(2);
const v1 = [-1000.0,-3.0,1000000000.0,-391956.48061502574,74.35342567444923,1.2989591057435152e+308,Infinity,-1000000.0,301638.9749980981];
FuzzerInjectionPoint(3);
class C2 {

    p(a4, a5) {
FuzzerInjectionPoint(5);
        try { a4.p(); } catch (e) {}
FuzzerInjectionPoint(6);
        new WeakRef(v0);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v9 = new C2();
FuzzerInjectionPoint(10);
const v10 = v9.p(v9);
FuzzerInjectionPoint(11);
v1.toLocaleString();
FuzzerInjectionPoint(12);
const v14 = new Uint32Array(3127);
FuzzerInjectionPoint(13);
const v15 = v14.join(Uint32Array);
FuzzerInjectionPoint(14);
v15.replaceAll(v10, v15);