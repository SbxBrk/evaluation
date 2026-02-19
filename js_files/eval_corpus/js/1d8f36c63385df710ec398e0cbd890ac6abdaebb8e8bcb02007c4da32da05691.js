
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
for (let v3 = 0; v3 < 25; v3++) {
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 10; v4++) {
FuzzerInjectionPoint(5);
        v4++;
FuzzerInjectionPoint(6);
        const v11 = {

            toString(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
                Object.defineProperty(a10, "d", { value: a8 });
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        Object.defineProperty(v11, "d", { value: v11 });
FuzzerInjectionPoint(12);
        let v12;
FuzzerInjectionPoint(13);
        try { v12 = v11.toString(Symbol, Symbol, v4, v11); } catch (e) {}
FuzzerInjectionPoint(14);
        v12 ?? v12;
FuzzerInjectionPoint(15);
        v11.d = 7;
FuzzerInjectionPoint(16);
        const v14 = {};
FuzzerInjectionPoint(17);
        v14.h = v14;
FuzzerInjectionPoint(18);
        const v15 = {};
FuzzerInjectionPoint(19);
        v15.e = v15;
FuzzerInjectionPoint(20);
        v15.d = 7;
FuzzerInjectionPoint(21);
        v15.e = v3;
FuzzerInjectionPoint(22);
        const v16 = {};
FuzzerInjectionPoint(23);
        v16.e = v16;
FuzzerInjectionPoint(24);
        v16.e = v16;
FuzzerInjectionPoint(25);
        v16.d = 7;
FuzzerInjectionPoint(26);
        v16.c = v4;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
~C2;