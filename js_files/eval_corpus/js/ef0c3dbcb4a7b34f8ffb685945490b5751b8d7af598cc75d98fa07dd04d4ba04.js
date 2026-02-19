
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C1 {

    g = v0;

}
FuzzerInjectionPoint(5);
new C1();
FuzzerInjectionPoint(6);
new Uint32Array();
FuzzerInjectionPoint(7);
for (let v10 = 0; v10 < 100; v10++) {
FuzzerInjectionPoint(8);
    const v17 = {

        valueOf() {
FuzzerInjectionPoint(10);
            let v12;
FuzzerInjectionPoint(11);
            try { v12 = this(42280); } catch (e) {}
FuzzerInjectionPoint(12);
            ("dNd").toUpperCase(BigInt64Array, v12, ..."dNd", ..."dNd", ..."dNd");
FuzzerInjectionPoint(13);
            v12 === "boolean";
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    Array[Symbol] = Symbol;
FuzzerInjectionPoint(17);
    v17.valueOf(v17);
FuzzerInjectionPoint(18);
}