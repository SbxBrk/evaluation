
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    return 128;

}

const v5 = [f2,f2,f2];

const v6 = { arguments: v5, type: "function" };

v6.flushDenormals = 128;

new Worker(f2, v6);

function f8(a9) {

    function f10() {

        return f10;

    }

    Object.defineProperty(a9, "toString", { writable: true, get: f10 });

    a9.unicodeSets = a9;

    return a9;

}

try { f8(Date); } catch (e) {}