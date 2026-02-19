
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 100; v2++) {
FuzzerInjectionPoint(2);
    const v11 = {

        valueOf() {
FuzzerInjectionPoint(4);
            const v5 = BigInt64Array?.__defineGetter__;
FuzzerInjectionPoint(5);
            v5.name;
FuzzerInjectionPoint(6);
            try { new v5(-268435456); } catch (e) {}
FuzzerInjectionPoint(7);
            ("dNd").fontcolor()[0];
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v11.valueOf(v11, v11);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C13 {

}
FuzzerInjectionPoint(14);
new C13();
FuzzerInjectionPoint(15);
class C16 {

}
FuzzerInjectionPoint(17);
Symbol.toPrimitive;