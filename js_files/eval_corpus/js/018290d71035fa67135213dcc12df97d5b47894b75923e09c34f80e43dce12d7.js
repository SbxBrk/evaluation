
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    class C1 {

    }

    function f2(a3, a4) {

        const v5 = [4096,13,1024,129,1199911847,10,-11,9];

        const v6 = {};

        function f7(a8) {

            try { a8(f0); } catch (e) {}

            f2(C1, v6);

            return f0;

        }

        v6.get = f7;

        const v12 = new Proxy(v5, v6);

        v12[3];

        return a3;

    }

    C1.valueOf = f2;

    C1.valueOf();

    return C1;

}

new Worker(f0, { type: "function" });

function f19() {

    return "function";

}

new Worker(f19, { type: "function" });