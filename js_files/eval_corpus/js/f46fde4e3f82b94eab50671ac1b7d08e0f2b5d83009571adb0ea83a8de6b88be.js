
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array);

const v4 = /C(?=)/mudi;

function f8(a9) {

    function f10() {

        return 160;

    }

    const v11 = {};

    try {

        [] = v1;

        function F12(a14, a15, a16, a17) {

            if (!new.target) { throw 'must be called with new'; }

        }

        new F12(f10, f8, a9, a9);

        new F12();

        new F12();

        v4.exec();

    } catch(e22) {

    }

    [[-4.0,f10,["function",-2147483649n,v11],-3.368295589687382e+307],160,-4.0];

}

f8(-2147483649n);

f8();

%OptimizeFunctionOnNextCall(f8);

f8(Uint8Array);