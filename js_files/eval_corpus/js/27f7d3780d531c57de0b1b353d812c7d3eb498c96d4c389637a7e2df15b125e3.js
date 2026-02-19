
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.3245795695367565,-0.0,3.0,1.192800424474539e+307];
FuzzerInjectionPoint(2);
new Int8Array(13215299);
FuzzerInjectionPoint(3);
const v29 = {

    m(a5, a6) {
FuzzerInjectionPoint(5);
        const v8 = {};
FuzzerInjectionPoint(6);
        gc(v8);
FuzzerInjectionPoint(7);
        const v10 = {};
FuzzerInjectionPoint(8);
        class C12 extends Uint32Array {

        }
FuzzerInjectionPoint(10);
        class C13 {

        }
FuzzerInjectionPoint(12);
        function f14(a15, a16) {
FuzzerInjectionPoint(13);
            const v17 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(14);
            v17[1] = v17;
FuzzerInjectionPoint(15);
            const v18 = {};
FuzzerInjectionPoint(16);
            v18.d = v18;
FuzzerInjectionPoint(17);
            return v18;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        const v19 = f14(v8, Int8Array);
FuzzerInjectionPoint(20);
        class C20 {

            constructor(a22, a23) {
FuzzerInjectionPoint(22);
                const v24 = a22.propertyIsEnumerable(v1);
FuzzerInjectionPoint(23);
                this.e(v24, v24, gc);
FuzzerInjectionPoint(24);
                %OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(25);
            }

            e = f14;

        }
FuzzerInjectionPoint(28);
        new C20(v19);
FuzzerInjectionPoint(29);
        new C20(C13);
FuzzerInjectionPoint(30);
        C12.from(v10);
FuzzerInjectionPoint(31);
        return Uint32Array;
FuzzerInjectionPoint(32);
    },

};
FuzzerInjectionPoint(34);
v29.m(v29, 13215299);