
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {

    function f1() {

        function F2() {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v6 = d8.test.FastCAPI;

        const v7 = new v6();

        try { v7.compare_pointers(65535, F2); } catch (e) {}

        return v6;

    }

    %OptimizeFunctionOnNextCall(f1);

    f1();

}