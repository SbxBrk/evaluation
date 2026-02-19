
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    let v3 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(4);
    const v4 = [v2,v2,v2,v2,v2];
FuzzerInjectionPoint(5);
    const v12 = {

        valueOf(a6) {
FuzzerInjectionPoint(7);
            let v8 = 1.821795989686298e+307;
FuzzerInjectionPoint(8);
            for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(9);
                ("toSorted").match(a6);
FuzzerInjectionPoint(10);
                --v8;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            %VerifyType(v4);
FuzzerInjectionPoint(13);
            return v2;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v12.valueOf(v4);
FuzzerInjectionPoint(17);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(18);
        const v15 = v14 >>> v14;
FuzzerInjectionPoint(19);
        function f16() {
FuzzerInjectionPoint(20);
            const v17 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(21);
            for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(22);
                v15 & v18;
FuzzerInjectionPoint(23);
                v18 * v17;
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            return v17;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f16();
FuzzerInjectionPoint(28);
        v3 ||= Date;
FuzzerInjectionPoint(29);
        v2[v14];
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    return Date;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f1();
FuzzerInjectionPoint(34);
f1();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(36);
f1();