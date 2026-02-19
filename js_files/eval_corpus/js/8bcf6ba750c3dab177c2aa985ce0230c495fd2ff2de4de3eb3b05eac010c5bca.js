
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return {};

}

const v2 = f0();

for (const v5 in "toTimeString") {

    function F6(a8, a9, a10) {

        if (!new.target) { throw 'must be called with new'; }

        const v11 = this?.__defineGetter__;

        try { new v11(v2, F6); } catch (e) {}

        ~a9;

        this.f = v5;

    }

    let v14;

    try { v14 = new F6(v2, v2); } catch (e) {}

    new F6();

    new F6(v5, v14, F6);

    new F6("undefined");

}

class C18 {

}

let v19 = new WebAssembly.Memory({ initial: 6, address: 'i32' });

v19.type();