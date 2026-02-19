
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        const v7 = new ArrayBuffer(3538);
FuzzerInjectionPoint(5);
        const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(6);
        const v10 = {};
FuzzerInjectionPoint(7);
        function f11(a12) {
FuzzerInjectionPoint(8);
            v9.fill(a12);
FuzzerInjectionPoint(9);
            return ArrayBuffer;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        Object.defineProperty(v10, 0, { configurable: true, set: f11 });
FuzzerInjectionPoint(12);
        for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(13);
            v10["p" >> v14] = v14;
FuzzerInjectionPoint(14);
            const v18 = new Uint32Array();
FuzzerInjectionPoint(15);
            const v20 = new Int8Array(v7);
FuzzerInjectionPoint(16);
            const v22 = [];
FuzzerInjectionPoint(17);
            Reflect.apply(v18.sort, v20, v22);
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C1();