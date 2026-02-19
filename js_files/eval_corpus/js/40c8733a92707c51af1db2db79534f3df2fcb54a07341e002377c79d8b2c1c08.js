
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array();
FuzzerInjectionPoint(2);
class C3 {

    static {
FuzzerInjectionPoint(4);
        const v6 = new Float64Array();
FuzzerInjectionPoint(5);
        const v10 = 536870889n + 536870889n;
FuzzerInjectionPoint(6);
        const v11 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(7);
        class C12 {

        }
FuzzerInjectionPoint(9);
        for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(10);
            const v13 = v11.toSpliced();
FuzzerInjectionPoint(11);
            function F14(a16, a17, a18) {
FuzzerInjectionPoint(12);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
                const v19 = a18?.entries;
FuzzerInjectionPoint(14);
                try { new v19(Uint32Array, v10, 257, v19, v6); } catch (e) {}
FuzzerInjectionPoint(15);
                this.c = v13;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            new F14();
FuzzerInjectionPoint(18);
            new F14(C12, v13);
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }

}