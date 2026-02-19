
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {

    function f0() {

        function F1() {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v3 = [536870912,4];

        const t6 = d8.test.FastCAPI;

        const v7 = new t6();

        try { v7.compare_pointers(v3, F1); } catch (e) {}

        return v3;

    }

    %OptimizeFunctionOnNextCall(f0);

    f0();

}