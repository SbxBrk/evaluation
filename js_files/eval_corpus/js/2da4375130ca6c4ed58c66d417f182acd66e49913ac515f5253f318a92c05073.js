
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f3() {

        const t2 = this.Float16Array;

        const v7 = new t2();

        function f8() {

            return a2;

        }

        ({"buffer":f8,"byteOffset":Uint32Array,"length":f3,} = v7);

        return this;

    }

    f3(a1, a2, f3);

    return a1;

}

f0();

f0();

%OptimizeFunctionOnNextCall(f0);

f0();