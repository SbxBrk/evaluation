
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = {};

    function f2() {

        return f0;

    }

    v1.toString = f2;

    return v1;

}

const v4 = /X*/dgiy;

v4.f = 100;

try { ("268435440").replace(v4, f0); } catch (e) {}