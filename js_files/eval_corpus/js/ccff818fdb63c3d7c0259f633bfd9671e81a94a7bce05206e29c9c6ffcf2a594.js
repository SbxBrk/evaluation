
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array();

(8).toExponential(8);

class C14 extends Int16Array {

}

function f17(a18, a19) {

    const v21 = Symbol.dispose;

    const v23 = {

        [v21]() {

            return "undefined";

        },

    };

    using v24 = v23;

    return v21;

}

WeakSet.toString = f17;

function f25(a26, a27) {

    const v29 = { [WeakSet]: a27, h: "Dpc" };

}

const v33 = new Uint8Array(255);

v33.find(f25);