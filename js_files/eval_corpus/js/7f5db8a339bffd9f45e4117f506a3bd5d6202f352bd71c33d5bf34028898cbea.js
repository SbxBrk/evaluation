
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v1[v2];
FuzzerInjectionPoint(5);
        const v4 = [v1,v1,v1,v1];
FuzzerInjectionPoint(6);
        const v7 = {

            valueOf() {
FuzzerInjectionPoint(8);
                const t0 = "dNd";
FuzzerInjectionPoint(9);
                t0[2699094064] -= v4;
FuzzerInjectionPoint(10);
                return f0;
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    let v8 = 15;
FuzzerInjectionPoint(15);
    v8++;
FuzzerInjectionPoint(16);
    for (let [i12, i13] = (() => {
FuzzerInjectionPoint(17);
            10 * 10;
FuzzerInjectionPoint(18);
            return [v8, 10];
FuzzerInjectionPoint(19);
        })();

        i13 % i13;

        ) {
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return v8;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(28);
f0();