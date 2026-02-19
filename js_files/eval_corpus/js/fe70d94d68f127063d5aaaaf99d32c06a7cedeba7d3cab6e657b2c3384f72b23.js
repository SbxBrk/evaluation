
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [10] = 10;

}

new C1();

new Float64Array();

for (let i = 0; i < 5; i++) {

    function F6() {

        if (!new.target) { throw 'must be called with new'; }

        function F8(a10) {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v13 = new Uint8ClampedArray(4096);

        new Float32Array(F8, ...v13, 4096);

    }

    for (let v15 = 0; v15 < 25; v15++) {

        new F6();

    }

}