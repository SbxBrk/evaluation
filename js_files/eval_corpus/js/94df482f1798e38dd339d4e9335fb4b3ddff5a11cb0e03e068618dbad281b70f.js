
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Uint32Array {

    static valueOf(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f8(a9, a10) {
FuzzerInjectionPoint(4);
            return f8;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v13 = [this,this,this,this];
FuzzerInjectionPoint(7);
        v13[1073741823] = WeakSet;
FuzzerInjectionPoint(8);
        v13[1] = v13;
FuzzerInjectionPoint(9);
        Worker(f8, { arguments: v13, type: "function" });
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
try { C2.valueOf(); } catch (e) {}