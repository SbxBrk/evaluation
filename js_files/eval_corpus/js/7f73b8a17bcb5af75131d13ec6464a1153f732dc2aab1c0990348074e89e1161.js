
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2;

try { v2 = (128).fill(); } catch (e) {}

function f3(a4) {

    function f6(a7) {

        a7.a &= 512;

        return a4;

    }

    this.onmessage = f6;

    return 128;

}

const v10 = [v2];

new Worker(f3, { arguments: v10, type: "function" });