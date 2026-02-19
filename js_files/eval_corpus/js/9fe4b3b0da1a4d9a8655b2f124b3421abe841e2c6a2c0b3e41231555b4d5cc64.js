
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F4(a6) {

        if (!new.target) { throw 'must be called with new'; }

        /xyz??NS[\p{Script_Extensions=Mongolian}&&\p{Number}]*/mdvi.test(a1);

    }

    new F4(f0);

    return f0;

}

const v12 = { type: "function" };

const v13 = new Worker(f0, v12);

v13.getMessage(f0, Worker, v12);