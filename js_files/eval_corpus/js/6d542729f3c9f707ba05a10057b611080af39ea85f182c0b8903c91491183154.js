
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "execution") {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
            return v1;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        let v9 = 6;
FuzzerInjectionPoint(8);
        const v10 = v9++;
FuzzerInjectionPoint(9);
        let v11 = undefined;
FuzzerInjectionPoint(10);
        const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
        let v13 = -4294967295;
FuzzerInjectionPoint(12);
        [v11,v13] = v12;
FuzzerInjectionPoint(13);
        constructor(constructor, [v10,v10,v10], constructor);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v17 = v3.execution;
FuzzerInjectionPoint(16);
    let v18;
FuzzerInjectionPoint(17);
    try { v18 = v17.bold(v3); } catch (e) {}
FuzzerInjectionPoint(18);
    gc(v18);
FuzzerInjectionPoint(19);
    class C20 {

    }
FuzzerInjectionPoint(21);
    let v21 = -1.7976931348623157e+308;
FuzzerInjectionPoint(22);
    const v22 = v21--;
FuzzerInjectionPoint(23);
    v22 * v22;
FuzzerInjectionPoint(24);
    class C25 extends null {

    }
FuzzerInjectionPoint(26);
    const v31 = {

        toString(a27, a28, a29, a30) {
FuzzerInjectionPoint(28);
            return "execution";
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
}