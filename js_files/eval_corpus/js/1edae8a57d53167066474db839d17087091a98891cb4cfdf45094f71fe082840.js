
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i6 = 0, i7 = 10; i7; i7--) {

        const v13 = [7,-2147483648,-1709638802,1369172756,-12,512];

        function f14(a15, a16, a17) {

            typeof v13;

            eval();

            return a2;

        }

        f14();

    }

    return f0;

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage();