
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f3() {

        let v6 = new Int8Array(1354);

        return v6++;

    }

    f3();

    f3();

    function f11(a12) {

    }

    this.onmessage = f11;

}

new Worker(f0, { type: "function" });

new Uint16Array(1073741824);